import type { MenuItem } from "@/data/menuData";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Import menu images
import empanadaCamaronImg from "@/assets/empanada-camaron.jpeg";
import empanadaQuesoImg from "@/assets/empanada-queso.jpeg";

const menuImages: Record<string, string> = {
  "empanada-camaron": empanadaCamaronImg,
  "empanada-queso": empanadaQuesoImg,
};

interface MenuCardProps {
  item: MenuItem;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(price);
};

type MenuCardBaseProps = MenuCardProps & {
  hasImage: boolean;
  onOpenImage?: () => void;
};

const MenuCardBase = ({ item, hasImage, onOpenImage }: MenuCardBaseProps) => {
  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (!hasImage || !onOpenImage) {
      return;
    }

    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    onOpenImage();
  };

  const handleClick = () => {
    if (!hasImage || !onOpenImage) {
      return;
    }
    onOpenImage();
  };
  
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-border/50 bg-card shadow-soft transition-all duration-300",
        "hover:-translate-y-0.5 hover:shadow-elevated hover:border-orange-500/40",
        "focus-within:shadow-elevated focus-within:border-orange-500/50",
        "motion-reduce:transform-none motion-reduce:transition-none",
        !item.available && "opacity-60"
      )}
      tabIndex={0}
      aria-label={`${item.name} - ${formatPrice(item.price)}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-linear-to-br from-orange-500/15 via-transparent to-transparent" />
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <h3 className={cn(
              "font-display text-lg font-semibold transition-colors group-hover:text-orange-600",
              hasImage ? "text-foreground" : "text-foreground"
            )}>
              {item.name}
            </h3>
            {item.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2 font-body">
                {item.description}
              </p>
            )}
          </div>
          <div className="flex flex-col items-end flex-shrink-0">
            <span className="font-display font-bold text-lg text-orange-600 transition-transform duration-300 group-hover:scale-105">
              {formatPrice(item.price)}
            </span>
            {!item.available && (
              <span className="text-xs text-destructive font-body mt-1">
                No disponible
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 origin-left scale-x-0 bg-gradient-hero transition-transform duration-300 group-hover:scale-x-100" />
    </div>
  );
};

const MenuCardWithImageDialog = ({ item }: MenuCardProps) => {
  const hasImage = item.image && menuImages[item.image];
  const [open, setOpen] = useState(false);

  if (!hasImage) {
    return <MenuCardBase item={item} hasImage={false} />;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div>
        <MenuCardBase item={item} hasImage={!!hasImage} onOpenImage={() => setOpen(true)} />

        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-display">{item.name}</DialogTitle>
          </DialogHeader>
          <div className="relative overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={menuImages[item.image!]}
              alt={item.name}
              className="h-[240px] w-full object-cover object-center sm:h-[360px]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
          </div>
        </DialogContent>
      </div>
    </Dialog>
  );
};

export default MenuCardWithImageDialog;
