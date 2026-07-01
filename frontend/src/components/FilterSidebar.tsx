import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ColorSelector } from "./ColorSelector";
import { SizeSelector } from "./SizeSelector";
import { RatingStars } from "./RatingStars";

interface FilterState {
  categories: string[];
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  minRating: number;
  tags: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

export function FilterSidebar({ filters, onFilterChange, className }: FilterSidebarProps) {
  const categories = ["Shirts", "T-Shirts", "Jeans", "Jackets", "Hoodies", "Sneakers", "Caps"];
  const allSizes = ["XS", "S", "M", "L", "XL", "XXL", "7", "8", "9", "10", "11", "12"];
  const allColors = ["#000000", "#ffffff", "#4b5563", "#1d4ed8", "#1e3a8a", "#f3f4f6", "#d1d5db", "#111827"];

  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter((c) => c !== category);
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleSizeToggle = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ ...filters, sizes: newSizes });
  };

  const handleColorToggle = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter((c) => c !== color)
      : [...filters.colors, color];
    onFilterChange({ ...filters, colors: newColors });
  };

  return (
    <div className={className}>
      <h3 className="font-serif text-xl mb-6">Filters</h3>
      
      <Accordion type="multiple" defaultValue={["category", "price"]} className="w-full">
        <AccordionItem value="category">
          <AccordionTrigger className="text-sm font-medium hover:no-underline">Category</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-1">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`cat-${category}`} 
                    checked={filters.categories.includes(category)}
                    onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                  />
                  <Label htmlFor={`cat-${category}`} className="text-sm font-normal cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-medium hover:no-underline">Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="pt-4 px-2 pb-2">
              <Slider
                defaultValue={[0, 1999]}
                value={filters.priceRange}
                max={1999}
                step={100}
                onValueChange={(val) => onFilterChange({ ...filters, priceRange: val as [number, number] })}
                className="mb-6"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="border px-2 py-1 rounded-md min-w-[70px] text-center">&#8377;{filters.priceRange[0]}</span>
                <span className="text-muted-foreground">-</span>
                <span className="border px-2 py-1 rounded-md min-w-[70px] text-center">&#8377;{filters.priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="size">
          <AccordionTrigger className="text-sm font-medium hover:no-underline">Size</AccordionTrigger>
          <AccordionContent>
            <div className="pt-2">
              <div className="flex flex-wrap gap-2">
                {allSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSizeToggle(size)}
                    className={`h-9 min-w-[2.5rem] px-2 border rounded-md text-xs font-medium transition-colors ${
                      filters.sizes.includes(size)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-background hover:bg-muted text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>



        <AccordionItem value="rating">
          <AccordionTrigger className="text-sm font-medium hover:no-underline">Rating</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-1">
              {[4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`rating-${rating}`} 
                    checked={filters.minRating === rating}
                    onCheckedChange={(checked) => onFilterChange({ ...filters, minRating: checked ? rating : 0 })}
                  />
                  <Label htmlFor={`rating-${rating}`} className="text-sm font-normal cursor-pointer flex items-center">
                    <RatingStars rating={rating} />
                    <span className="ml-2 text-muted-foreground">& Up</span>
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
