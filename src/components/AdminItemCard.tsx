import type { MenuItem, Category } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminItemCardProps {
  item: MenuItem;
  category?: Category;
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
  onToggleAvailability: (id: string) => void;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(price);
};

const AdminItemCard = ({
  item,
  category,
  onEdit,
  onDelete,
  onToggleAvailability,
}: AdminItemCardProps) => {
  return (
    <div
      className={cn(
        "bg-card rounded-lg p-4 shadow-soft border border-border/50 transition-all",
        !item.available && "opacity-70"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display font-semibold text-foreground">
              {item.name}
            </h3>
            {category && (
              <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground font-body">
                {category.icon} {category.name}
              </span>
            )}
          </div>
          {item.description && (
            <p className="text-sm text-muted-foreground mt-1 font-body">
              {item.description}
            </p>
          )}
          <p className="font-display font-bold text-primary mt-2">
            {formatPrice(item.price)}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="flex flex-col items-center gap-1">
            <Switch
              checked={item.available}
              onCheckedChange={() => onToggleAvailability(item.id)}
            />
            <span className="text-xs text-muted-foreground font-body">
              {item.available ? "Activo" : "Inactivo"}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(item)}
              className="h-8 w-8"
            >
              <Pencil className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(item.id)}
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminItemCard;
