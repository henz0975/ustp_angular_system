import { Injectable } from '@angular/core';
import { CartItem, PurchaseRecord } from '../models/library.model';
import { BookService } from './book.service';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {
  private storageKey = 'purchaseRecords';

  constructor(private bookService: BookService) {}

  getPurchases(): PurchaseRecord[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  savePurchases(purchases: PurchaseRecord[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(purchases));
  }

  checkout(items: CartItem[], user: any) {
    if (!items.length) {
      return {
        ok: false,
        message: 'Your cart is empty.'
      };
    }

    const books = this.bookService.getBooks();
    const unavailableItem = items.find(item => {
      const book = books.find(record => record.id === item.bookId);
      return !book || book.availableCopies < item.quantity;
    });

    if (unavailableItem) {
      return {
        ok: false,
        message: `${unavailableItem.title} does not have enough available copies.`
      };
    }

    items.forEach(item => {
      this.bookService.markSold(item.bookId, item.quantity);
    });

    const purchase: PurchaseRecord = {
      id: `purchase-${Date.now()}`,
      buyer: user?.fullName || user?.username || 'Student',
      buyerId: user?.studentId || user?.username || 'student',
      items: [...items],
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      purchasedAt: new Date().toISOString()
    };

    const purchases = this.getPurchases();
    purchases.push(purchase);
    this.savePurchases(purchases);

    return {
      ok: true,
      message: 'Purchase complete.',
      purchase
    };
  }
}
