import { cn } from "@/lib/utils";

interface ColorSelectorProps {
  colors: string[];
  selectedColor?: string;
  onSelect: (color: string) => void;
  className?: string;
}

export function ColorSelector({ colors, selectedColor, onSelect, className }: ColorSelectorProps) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onSelect(color)}
          className={cn(
            "w-8 h-8 rounded-full border-2 focus:outline-none transition-all",
            selectedColor === color ? "border-primary scale-110" : "border-transparent hover:scale-105"
          )}
          style={{ backgroundColor: color }}
          data-testid={`color-select-${color.replace("#", "")}`}
          aria-label={`Select color ${color}`}
        >
          <span className="sr-only">{color}</span>
        </button>
      ))}
    </div>
  );
}
