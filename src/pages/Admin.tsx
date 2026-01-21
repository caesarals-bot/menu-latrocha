import { useState, useMemo } from "react";
import { useMenu } from "@/context/MenuContext";
import AdminItemCard from "@/components/AdminItemCard";
import MenuItemForm from "@/components/MenuItemForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, Search } from "lucide-react";
import type { MenuItem } from "@/data/menuData";
import { toast } from "sonner";

const Admin = () => {
  const { menuItems, categories, addMenuItem, updateMenuItem, deleteMenuItem, toggleAvailability } = useMenu();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === "all" || item.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [menuItems, searchQuery, filterCategory]);

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleSave = (item: Omit<MenuItem, "id"> | MenuItem) => {
    if ("id" in item) {
      updateMenuItem(item.id, item);
      toast.success("Plato actualizado correctamente");
    } else {
      addMenuItem(item);
      toast.success("Plato creado correctamente");
    }
    setEditingItem(null);
  };

  const handleDelete = () => {
    if (deleteConfirmId) {
      deleteMenuItem(deleteConfirmId);
      toast.success("Plato eliminado correctamente");
      setDeleteConfirmId(null);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  const getCategoryForItem = (categoryId: string) => {
    return categories.find((cat) => cat.id === categoryId);
  };

  return (
    <div>
      {/* Admin Header */}
      <section className="bg-card border-b border-border py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                Administrar Menú
              </h1>
              <p className="font-body text-muted-foreground">
                {menuItems.length} platos en total
              </p>
            </div>
            <Button
              onClick={() => setIsFormOpen(true)}
              className="font-body gap-2 shadow-elevated"
            >
              <Plus className="w-4 h-4" />
              Nuevo Plato
            </Button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-background border-b border-border py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar platos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 font-body"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-[200px] font-body">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="font-body">
                  Todas las categorías
                </SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id} className="font-body">
                    {cat.icon} {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Items List */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid gap-3">
          {filteredItems.map((item) => (
            <AdminItemCard
              key={item.id}
              item={item}
              category={getCategoryForItem(item.category)}
              onEdit={handleEdit}
              onDelete={(id) => setDeleteConfirmId(id)}
              onToggleAvailability={toggleAvailability}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="font-body text-muted-foreground text-lg">
              No se encontraron platos
            </p>
            {searchQuery && (
              <Button
                variant="link"
                onClick={() => setSearchQuery("")}
                className="font-body mt-2"
              >
                Limpiar búsqueda
              </Button>
            )}
          </div>
        )}
      </main>

      {/* Form Dialog */}
      <MenuItemForm
        open={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSave}
        item={editingItem}
        categories={categories}
      />

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteConfirmId}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              ¿Eliminar este plato?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body">
              Esta acción no se puede deshacer. El plato será eliminado permanentemente del menú.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="font-body">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-body"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admin;
