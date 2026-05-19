import { Product } from '../types';

interface CartItem extends Product {
  quantity: number;
}

export const useCart = () => {
  const getCart = (): CartItem[] => {
    const stored = localStorage.getItem('luxehome_cart');
    return stored ? JSON.parse(stored) : [];
  };

  const saveCart = (items: CartItem[]) => {
    localStorage.setItem('luxehome_cart', JSON.stringify(items));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const addItem = (product: Product) => {
    const items = getCart();
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ ...product, quantity: 1 });
    }
    saveCart(items);
    window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: `Đã thêm ${product.name} vào giỏ hàng`, type: 'success' } }));
  };

  const removeItem = (id: string) => {
    const items = getCart().filter(i => i.id !== id);
    saveCart(items);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    const items = getCart();
    const item = items.find(i => i.id === id);
    if (item) {
      item.quantity = quantity;
      saveCart(items);
    }
  };

  const getTotal = () => {
    return getCart().reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  return { getCart, addItem, removeItem, updateQuantity, getTotal, clearCart: () => saveCart([]) };
};
