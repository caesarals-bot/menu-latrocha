import type { Category, MenuItem } from "@/data/menuData";
import MenuCard from "./MenuCard";

interface CategorySectionProps {
  category: Category;
  items: MenuItem[];
}

const CategorySection = ({ category, items }: CategorySectionProps) => {
  if (items.length === 0) return null;

  return (
    <section className="mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-center gap-3 mb-5">
        <span className="text-3xl">{category.icon}</span>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
          {category.name}
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
      </div>
      
      <div className="grid gap-3 md:gap-4">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
