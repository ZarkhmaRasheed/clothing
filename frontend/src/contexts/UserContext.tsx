import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  orders: Order[];
}

interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size: string;
}

interface OrderData {
  items: OrderItem[];
  total: number;
  shippingInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zipCode?: string;
    notes?: string;
  };
}

interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addOrder: (orderData: OrderData) => Promise<boolean>;
  getMyOrders: () => Promise<any[]>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('user');
    const isLoggedInFlag = localStorage.getItem('isLoggedIn');
    const token = localStorage.getItem('token');
    
    if (savedUser && isLoggedInFlag === 'true' && token) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('token');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        const userData: User = {
          id: data.data._id,
          name: data.data.name,
          email: data.data.email,
          orders: JSON.parse(localStorage.getItem(`orders_${data.data.email}`) || '[]')
        };
        
        setUser(userData);
        setIsLoggedIn(true);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('token', data.data.token);
        
        return true;
      } else {
        console.error('Login failed:', data.message);
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        const userData: User = {
          id: data.data._id,
          name: data.data.name,
          email: data.data.email,
          orders: []
        };
        
        setUser(userData);
        setIsLoggedIn(true);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('token', data.data.token);
        localStorage.setItem(`orders_${email}`, JSON.stringify([]));
        
        return true;
      } else {
        console.error('Signup failed:', data.message);
        return false;
      }
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('token');
  };

  const addOrder = async (orderData: OrderData): Promise<boolean> => {
    if (!user || !isLoggedIn) {
      return false;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No token found');
        return false;
      }

      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: orderData.items,
          shippingInfo: orderData.shippingInfo,
          totalAmount: orderData.total
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Network error' }));
        console.error('Order API error:', response.status, errorData);
        return false;
      }

      const data = await response.json();

      if (data.success && data.data) {
        // Update local user state with new order
        const newOrder: Order = {
          id: data.data._id,
          date: data.data.createdAt || new Date().toISOString(),
          items: data.data.items,
          total: data.data.totalAmount,
          status: data.data.status || 'pending',
          shippingAddress: `${data.data.shippingInfo.address}, ${data.data.shippingInfo.city}${data.data.shippingInfo.zipCode ? ', ' + data.data.shippingInfo.zipCode : ''}`
        };

        const updatedUser = {
          ...user,
          orders: [newOrder, ...user.orders]
        };

        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        localStorage.setItem(`orders_${user.email}`, JSON.stringify(updatedUser.orders));

        return true;
      } else {
        console.error('Order failed:', data.message || 'Unknown error');
        return false;
      }
    } catch (error) {
      console.error('Order error:', error);
      return false;
    }
  };

  const getMyOrders = async (): Promise<any[]> => {
    if (!user || !isLoggedIn) {
      return [];
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return [];
      }

      const response = await fetch('http://localhost:5000/api/orders/my-orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success && data.data) {
        return data.data;
      }
      return [];
    } catch (error) {
      console.error('Get orders error:', error);
      return [];
    }
  };

  const value: UserContextType = {
    user,
    isLoggedIn,
    login,
    signup,
    logout,
    addOrder,
    getMyOrders
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
