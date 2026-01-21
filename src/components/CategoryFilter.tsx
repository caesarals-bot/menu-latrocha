import type { Category } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useMemo, useRef } from "react";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const items = useMemo(() => {
    return [{ id: "__all__", name: "Todos", icon: "🍽️" }, ...categories];
  }, [categories]);

  useEffect(() => {
    const key = selectedCategory ?? "__all__";
    const element = itemRefs.current[key];
    element?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [selectedCategory]);

  return (
    <div className="group sticky top-[73px] z-40 border-b border-border bg-background/95 py-4 backdrop-blur-sm">
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-background to-transparent" />

        <div className="w-full overflow-x-auto px-4 pb-2">
          <div className="flex w-max gap-2 md:mx-auto flex-nowrap">
            {items.map((category) => {
              const isAll = category.id === "__all__";
              const isActive = isAll ? selectedCategory === null : selectedCategory === category.id;
              const handleClick = () => onSelectCategory(isAll ? null : category.id);

              return (
                <Button
                  key={category.id}
                  ref={(node) => {
                    itemRefs.current[category.id] = node;
                  }}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  onClick={handleClick}
                  className={cn(
                    "font-body whitespace-nowrap transition-all duration-200",
                    "hover:-translate-y-0.5 active:translate-y-0",
                    isActive
                      ? "bg-orange-500 text-white hover:bg-orange-600 shadow-elevated border-orange-500"
                      : "hover:bg-orange-500/10 hover:text-orange-600"
                  )}
                >
                  {category.icon} {category.name}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
