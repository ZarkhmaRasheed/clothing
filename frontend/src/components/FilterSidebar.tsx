import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

interface FilterSidebarProps {
  onApplyFilters: (filters: any) => void;
}

const FilterSidebar = ({ onApplyFilters }: FilterSidebarProps) => {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const categories = [
    "Maxi", "Kurti", "Kurta Set", "Lehenga", "Gharara", 
    "Sharara", "Saree", "Gown", "Anarkali"
  ];

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleSizeChange = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const handleApplyFilters = () => {
    onApplyFilters({
      priceRange,
      categories: selectedCategories,
      sizes: selectedSizes
    });
  };

  return (
    <div className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-border">
        <h3 className="font-semibold text-xl">Filters</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Categories */}
        <div>
          <h4 className="font-medium text-base mb-3">Categories</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => handleCategoryChange(category)}
                />
                <Label
                  htmlFor={category}
                  className="text-base cursor-pointer hover:text-accent transition-colors"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="font-medium text-base mb-3">Price Range</h4>
          <div className="space-y-4">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={1000}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-base text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Sizes */}
        <div>
          <h4 className="font-medium text-base mb-3">Sizes</h4>
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((size) => (
              <div key={size} className="flex items-center space-x-2">
                <Checkbox
                  id={size}
                  checked={selectedSizes.includes(size)}
                  onCheckedChange={() => handleSizeChange(size)}
                />
                <Label
                  htmlFor={size}
                  className="text-base cursor-pointer hover:text-accent transition-colors"
                >
                  {size}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="p-6 border-t border-border">
        <Button
          onClick={handleApplyFilters}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-base font-semibold"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterSidebar;
