import { useState } from "react";
import { useMenu } from "@/context/MenuContext";
import CategoryFilter from "@/components/CategoryFilter";
import CategorySection from "@/components/CategorySection";
import heroImage from "@/assets/hero-restaurant.jpg";

const Index = () => {
  const { menuItems, categories } = useMenu();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = selectedCategory
    ? categories.filter((cat) => cat.id === selectedCategory)
    : categories;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative text-primary-foreground py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-hero opacity-65" />
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in drop-shadow-lg">
            Nuestra Carta
          </h1>
          <p className="font-body text-lg md:text-xl opacity-95 max-w-2xl mx-auto animate-slide-up drop-shadow-md">
            Sabores del mar y la tierra, preparados con pasión en Caldera
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Category Filter */}
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Menu Content */}
      <main className="container mx-auto px-6 md:px-12 lg:px-20 py-8">
        {filteredCategories.map((category) => {
          const categoryItems = menuItems.filter(
            (item) => item.category === category.id && item.available
          );
          return (
            <CategorySection
              key={category.id}
              category={category}
              items={categoryItems}
            />
          );
        })}

        {/* Footer */}
        <footer className="text-center py-10 mt-10 border-t border-border">
          <p className="font-display text-2xl font-bold text-gradient mb-2">
            La Trocha
          </p>
          <p className="font-body text-muted-foreground text-sm">
            Cocinería Costera • Caldera, Chile
          </p>
          <p className="font-body text-muted-foreground text-xs mt-2">
            📍 @LATROCHA.CLDRA
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
