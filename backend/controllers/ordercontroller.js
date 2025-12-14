const Order = require('../models/order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingInfo, totalAmount } = req.body;

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingInfo,
      totalAmount
    });

    const populatedOrder = await Order.findById(order._id).populate('user', 'name email');

    console.log('✅ ============================================');
    console.log('✅ NEW ORDER PLACED - DATA SAVED SUCCESSFULLY!');
    console.log('✅ ============================================');
    console.log(`📝 Order ID: ${order._id}`);
    console.log(`🔢 Order Number: ${order.orderNumber}`);
    console.log(`👤 User: ${populatedOrder.user.name} (${populatedOrder.user.email})`);
    console.log(`📦 Items Count: ${items.length}`);
    console.log(`💰 Total Amount: $${totalAmount}`);
    console.log(`📍 Shipping To: ${shippingInfo.fullName}, ${shippingInfo.city}`);
    console.log(`📧 Email: ${shippingInfo.email}`);
    console.log(`📞 Phone: ${shippingInfo.phone}`);
    console.log(`💾 Database: mushaimCollection`);
    console.log(`📅 Created At: ${order.createdAt}`);
    console.log('✅ ============================================');

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      data: populatedOrder
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/my-orders
// @access  Private
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if order belongs to user
    if (order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message
    });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private
exports.updateOrder = async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if order belongs to user
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this order'
      });
    }

    order.status = status;
    await order.save();

    res.json({
      success: true,
      message: 'Order updated successfully',
      data: order
    });
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating order',
      error: error.message
    });
  }
};