import { useState, useEffect } from "react";
import type { MenuItem, Category } from "@/data/menuData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface MenuItemFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (item: Omit<MenuItem, "id"> | MenuItem) => void;
  item?: MenuItem | null;
  categories: Category[];
}

const MenuItemForm = ({
  open,
  onClose,
  onSave,
  item,
  categories,
}: MenuItemFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    available: true,
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description || "",
        price: item.price.toString(),
        category: item.category,
        available: item.available,
      });
    } else {
      setFormData({
        name: "",
        description: "",
        price: "",
        category: categories[0]?.id || "",
        available: true,
      });
    }
  }, [item, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const menuItem = {
      ...(item && { id: item.id }),
      name: formData.name,
      description: formData.description || undefined,
      price: parseInt(formData.price),
      category: formData.category,
      available: formData.available,
    };

    onSave(menuItem);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {item ? "Editar Plato" : "Nuevo Plato"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-body">
              Nombre *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="font-body"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="font-body">
              Descripción
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="font-body resize-none"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price" className="font-body">
                Precio (CLP) *
              </Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
                min="0"
                className="font-body"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="font-body">
                Categoría *
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger className="font-body">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id} className="font-body">
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 font-body"
            >
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 font-body">
              {item ? "Guardar Cambios" : "Crear Plato"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MenuItemForm;
