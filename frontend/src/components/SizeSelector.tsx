import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: string[];
  selectedSize?: string;
  onSelect: (size: string) => void;
  className?: string;
}

export function SizeSelector({ sizes, selectedSize, onSelect, className }: SizeSelectorProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onSelect(size)}
          className={cn(
            "h-10 min-w-[2.5rem] px-3 border rounded-md text-sm font-medium transition-colors",
            selectedSize === size
              ? "border-primary bg-primary text-primary-foreground"
              : "border-input bg-background hover:bg-muted text-foreground"
          )}
          data-testid={`size-select-${size}`}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
