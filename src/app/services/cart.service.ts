import { Injectable } from '@angular/core';
import { CartItem, LibraryBook } from '../models/library.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'cartBooks';

  getCart(): CartItem[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  saveCart(items: CartItem[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  addToCart(book: LibraryBook) {
    const items = this.getCart();
    const existing = items.find(item => item.bookId === book.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({
        bookId: book.id,
        title: book.title,
        author: book.author,
        price: Number(book.price) || 0,
        image: book.image,
        quantity: 1
      });
    }

    this.saveCart(items);
    return items;
  }

  updateQuantity(bookId: string, quantity: number) {
    const safeQuantity = Math.max(1, Number(quantity) || 1);
    const items = this.getCart().map(item =>
      item.bookId === bookId
        ? {
            ...item,
            quantity: safeQuantity
          }
        : item
    );

    this.saveCart(items);
    return items;
  }

  removeFromCart(bookId: string) {
    const items = this.getCart().filter(item => item.bookId !== bookId);
    this.saveCart(items);
    return items;
  }

  clearCart() {
    this.saveCart([]);
  }
}
