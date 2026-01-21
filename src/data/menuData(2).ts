export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  available: boolean;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export const categories: Category[] = [
  { id: "desayuno", name: "Desayuno", icon: "☕" },
  { id: "tentaciones", name: "Tentaciones Dulces", icon: "🍰" },
  { id: "tostadas", name: "Tostadas", icon: "🍞" },
  { id: "sandwich", name: "Sandwich", icon: "🥪" },
  { id: "jugos", name: "Jugos Naturales", icon: "🍹" },
  { id: "limonadas", name: "Limonadas", icon: "🍋" },
  { id: "empanadas", name: "Empanadas", icon: "🥟" },
  { id: "delicias-mar", name: "Delicias del Mar", icon: "🐟" },
  { id: "sopas", name: "Sopas", icon: "🍲" },
  { id: "costa-pacifico", name: "De la Costa del Pacífico", icon: "🌊" },
  { id: "ensaladas", name: "Ensaladas Especiales", icon: "🥗" },
  { id: "carnes", name: "Clásicos de Carne y Pollo", icon: "🍗" },
  { id: "alternativos", name: "Sabores Alternativos", icon: "🌮" },
  { id: "infantil", name: "Menú Infantil", icon: "👶" },
  { id: "postres", name: "Postres", icon: "🍮" },
  { id: "agregados", name: "Agregados", icon: "🍟" },
];

export const initialMenuItems: MenuItem[] = [
  // Desayuno
  { id: "1", name: "Té", price: 2000, category: "desayuno", available: true },
  { id: "2", name: "Café Soluble", price: 2000, category: "desayuno", available: true },
  { id: "3", name: "Café Grano", price: 3000, category: "desayuno", available: true },
  { id: "4", name: "Expreso", price: 3000, category: "desayuno", available: true },
  { id: "5", name: "Americano", price: 3500, category: "desayuno", available: true },
  { id: "6", name: "Capuchino", price: 3500, category: "desayuno", available: true },
  { id: "7", name: "Latte", price: 3500, category: "desayuno", available: true },
  { id: "8", name: "Café con Leche", price: 3500, category: "desayuno", available: true },
  { id: "9", name: "Chocolate Caliente", price: 3500, category: "desayuno", available: true },
  { id: "10", name: "Desayuno Ferroviario", description: "Paila de 3 Huevos, Pan, Té o Café", price: 5000, category: "desayuno", available: true },
  
  // Tentaciones Dulces
  { id: "11", name: "Kuchen Manzana", price: 3000, category: "tentaciones", available: true },
  { id: "12", name: "Pie de Limón", price: 3000, category: "tentaciones", available: true },
  { id: "13", name: "Torta del Día", price: 4000, category: "tentaciones", available: true },
  { id: "14", name: "Medialuna", price: 2000, category: "tentaciones", available: true },
  { id: "15", name: "Muffin", price: 2000, category: "tentaciones", available: true },
  
  // Tostadas
  { id: "16", name: "Tostada con Palta", description: "Porción con mantequilla", price: 4000, category: "tostadas", available: true },
  { id: "17", name: "Tostada con Mermelada", description: "Porción con mantequilla", price: 3500, category: "tostadas", available: true },
  
  // Sandwich
  { id: "18", name: "Barros Luco", description: "Pan Frica", price: 6000, category: "sandwich", available: true },
  { id: "19", name: "Ave Palta", description: "Pan Frica", price: 5500, category: "sandwich", available: true },
  
  // Jugos Naturales
  { id: "20", name: "Jugo de Piña", price: 4500, category: "jugos", available: true },
  { id: "21", name: "Jugo de Melón", price: 4500, category: "jugos", available: true },
  { id: "22", name: "Jugo de Naranja", price: 4500, category: "jugos", available: true },
  { id: "23", name: "Jugo de Frutilla", price: 4500, category: "jugos", available: true },
  { id: "24", name: "Jugo de Mango", price: 4500, category: "jugos", available: true },
  
  // Limonadas
  { id: "25", name: "Limonada Natural", description: "Jugo de limón natural", price: 4000, category: "limonadas", available: true },
  { id: "26", name: "Limonada con Jengibre", description: "Jugo de limón natural con jengibre", price: 4500, category: "limonadas", available: true },
  { id: "27", name: "Limonada con Menta", description: "Jugo de limón natural con menta", price: 4500, category: "limonadas", available: true },
  
  // Empanadas
  { id: "28", name: "Empanada de Queso", price: 3000, category: "empanadas", available: true, image: "empanada-queso" },
  { id: "29", name: "Empanada de Camarón y Queso", price: 3500, category: "empanadas", available: true, image: "empanada-camaron" },
  { id: "30", name: "Empanada de Mariscos", price: 3500, category: "empanadas", available: true },
  { id: "31", name: "Empanada de Ostión y Queso", price: 3500, category: "empanadas", available: true },
  
  // Delicias del Mar
  { id: "32", name: "Congrio Frito", description: "2 Medallones + 2 Agregados", price: 15000, category: "delicias-mar", available: true },
  { id: "33", name: "Dorado (Filete)", description: "2 Agregados", price: 13000, category: "delicias-mar", available: true },
  { id: "34", name: "Reineta (Filete)", description: "2 Agregados", price: 13000, category: "delicias-mar", available: true },
  { id: "35", name: "Pescado a lo Macho", description: "Pescado Frito, Arroz, Salsa de Mariscos Picante", price: 15000, category: "delicias-mar", available: true },
  
  // Sopas
  { id: "36", name: "Caldillo de Congrio", price: 12000, category: "sopas", available: true, image: "caldillo-congrio" },
  { id: "37", name: "Marinera", description: "Mariscos y Pescado", price: 13000, category: "sopas", available: true },
  
  // Costa del Pacífico
  { id: "38", name: "Fish & Chips", description: "Bastones de pescado fresco, papas fritas y ensalada coleslaw", price: 12000, category: "costa-pacifico", available: true, image: "fish-chips" },
  { id: "39", name: "Ceviche Individual", description: "Pescado roca con camarones", price: 8500, category: "costa-pacifico", available: true, image: "ceviche" },
  { id: "40", name: "Ceviche Especial", description: "Para compartir. Pescado roca del día, alcaparras, palta", price: 16000, category: "costa-pacifico", available: true, image: "ceviche" },
  { id: "41", name: "Ceviche Sazón Peruano", description: "Pescado del día, maíz, camote", price: 12000, category: "costa-pacifico", available: true, image: "ceviche" },
  { id: "42", name: "Churrasco Marino", description: "Pescado fresco, tomate, cebolla, mayonesa + papas fritas", price: 10000, category: "costa-pacifico", available: true },
  { id: "43", name: "Chicharrón de Pescado", description: "Trozos de pescado crujiente, ensalada criolla + papas fritas", price: 14000, category: "costa-pacifico", available: true },
  
  // Ensaladas Especiales
  { id: "44", name: "Ensalada César", description: "Lechuga, pollo, crutones, aceite de oliva, tomate, parmesano, salsa césar", price: 9500, category: "ensaladas", available: true },
  { id: "45", name: "Ensalada Falafel", description: "6 bolitas de falafel, ensalada de lechuga, tomate, palta, salsa árabe", price: 10000, category: "ensaladas", available: true },
  
  // Clásicos de Carne y Pollo
  { id: "46", name: "Hamburguesa Vacuno Italiana", description: "Pan, palta, tomate, mayonesa + papas fritas", price: 8500, category: "carnes", available: true },
  { id: "47", name: "Milanesa de Pollo", description: "+ 2 Agregados", price: 8000, category: "carnes", available: true },
  
  // Sabores Alternativos
  { id: "48", name: "Kebab Falafel", description: "Masa al Plato. Lechuga, tomate, cebolla morada, palta y papas fritas", price: 9000, category: "alternativos", available: true },
  { id: "49", name: "Kebab Pollo", description: "Masa al Plato. Lechuga, tomate, cebolla morada, palta y papas fritas", price: 9000, category: "alternativos", available: true },
  { id: "50", name: "Kebab Carne", description: "Masa al Plato. Lechuga, cebolla morada, palta, tomate y papas fritas", price: 10000, category: "alternativos", available: true },
  { id: "51", name: "Kebab Mixto Pollo/Carne", description: "Lechuga, cebolla morada, palta, tomate y papas fritas", price: 11000, category: "alternativos", available: true },
  { id: "52", name: "Kebab Mixto Pollo/Camarón", description: "Lechuga, cebolla morada, palta, tomate y papas fritas", price: 12500, category: "alternativos", available: true },
  { id: "53", name: "Pasta Alfredo", description: "Pollo o Camarón, Salsa bechamel con queso", price: 10000, category: "alternativos", available: true },
  { id: "54", name: "Risotto de Ostiones", price: 13500, category: "alternativos", available: true, image: "risotto" },
  { id: "55", name: "Risotto de Camarones", price: 13500, category: "alternativos", available: true, image: "risotto" },
  { id: "56", name: "Arroz con Mariscos", price: 16000, category: "alternativos", available: true },
  { id: "57", name: "Arroz con Mariscos + Ceviche", price: 20000, category: "alternativos", available: true },
  { id: "58", name: "Trío Marino", description: "Arroz con mariscos, ceviche, chicharrón", price: 25000, category: "alternativos", available: true },
  
  // Menú Infantil
  { id: "59", name: "Nuggets de Pollo (5 unidades)", description: "Con papas fritas", price: 6000, category: "infantil", available: true },
  { id: "60", name: "Nuggets de Pollo (10 unidades)", description: "Con papas fritas", price: 10000, category: "infantil", available: true },
  { id: "61", name: "Salchipapas Pequeño", price: 5000, category: "infantil", available: true },
  { id: "62", name: "Salchipapas Mediano", price: 7000, category: "infantil", available: true },
  { id: "63", name: "Salchipapas Grande", price: 9000, category: "infantil", available: true },
  
  // Postres
  { id: "64", name: "Crème Brûlée", price: 4000, category: "postres", available: true },
  { id: "65", name: "Tiramisú", price: 5500, category: "postres", available: true, image: "tiramisu" },
  { id: "66", name: "Cheesecake", price: 5500, category: "postres", available: true },
  { id: "67", name: "Manjarate", price: 4000, category: "postres", available: true },
  
  // Agregados
  { id: "68", name: "Tomate / Palta", price: 6000, category: "agregados", available: true },
  { id: "69", name: "Palmito / Palta", price: 6000, category: "agregados", available: true },
  { id: "70", name: "Apio / Palta", price: 4500, category: "agregados", available: true },
  { id: "71", name: "Ensalada Surtida", price: 6000, category: "agregados", available: true },
  { id: "72", name: "Papas Mayo", price: 4500, category: "agregados", available: true },
  { id: "73", name: "Ensalada a la Chilena", price: 4500, category: "agregados", available: true },
  { id: "74", name: "Ensalada Coleslaw", price: 4500, category: "agregados", available: true },
  { id: "75", name: "Papas Fritas Pequeñas", price: 4000, category: "agregados", available: true },
  { id: "76", name: "Papas Fritas Medianas", price: 6000, category: "agregados", available: true },
  { id: "77", name: "Papas Fritas Grandes", price: 8000, category: "agregados", available: true },
  { id: "78", name: "Arroz", price: 4500, category: "agregados", available: true },
  { id: "79", name: "2 Huevos Fritos", price: 3000, category: "agregados", available: true },
];
