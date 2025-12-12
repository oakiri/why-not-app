import { create } from 'zustand';

const useCartStore = create((set) => ({
  // ESTADO: El array que contendrá los productos del carrito
  items: [],

  // ACCIONES: Las funciones que modifican el estado

  // Añadir un producto al carrito
  addItem: (productToAdd) => {
    set((state) => {
      // Buscamos si el producto ya existe en el carrito (por su ID)
      const existingItem = state.items.find(item => item.id === productToAdd.id);

      if (existingItem) {
        // Si ya existe, actualizamos su cantidad
        const updatedItems = state.items.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + productToAdd.quantity }
            : item
        );
        return { items: updatedItems };
      } else {
        // Si no existe, lo añadimos al carrito
        return { items: [...state.items, productToAdd] };
      }
    });
  },

  // Eliminar un producto del carrito
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter(item => item.id !== productId),
    }));
  },

  // Limpiar todo el carrito
  clearCart: () => {
    set({ items: [] });
  },
}));

export default useCartStore;