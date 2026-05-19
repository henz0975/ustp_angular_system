import { Injectable } from '@angular/core';
import { LibraryBook } from '../models/library.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private storageKey = 'books';

  private starterBooks: LibraryBook[] = [
    {
      id: 'book-angular-mastery',
      title: 'Angular Mastery',
      author: 'John Carter',
      category: 'Programming',
      description: 'A practical guide for building modern Angular applications.',
      image: 'https://picsum.photos/300/400?random=1',
      price: 499,
      totalCopies: 12,
      availableCopies: 12,
      borrowedCopies: 0,
      soldCopies: 0,
      views: 0,
      rating: 5,
      createdAt: new Date().toISOString(),
      available: true
    },
    {
      id: 'book-science-explorer',
      title: 'Science Explorer',
      author: 'Maria Santos',
      category: 'Science',
      description: 'Explore core scientific concepts through approachable lessons.',
      image: 'https://picsum.photos/300/400?random=2',
      price: 350,
      totalCopies: 8,
      availableCopies: 8,
      borrowedCopies: 0,
      soldCopies: 0,
      views: 0,
      rating: 5,
      createdAt: new Date().toISOString(),
      available: true
    },
    {
      id: 'book-history-civilization',
      title: 'History Of Civilization',
      author: 'Kevin Reyes',
      category: 'History',
      description: 'A survey of major civilizations and their influence.',
      image: 'https://picsum.photos/300/400?random=3',
      price: 420,
      totalCopies: 10,
      availableCopies: 10,
      borrowedCopies: 0,
      soldCopies: 0,
      views: 0,
      rating: 5,
      createdAt: new Date().toISOString(),
      available: true
    }
  ];

  getBooks(): LibraryBook[] {
    const saved = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    const books = saved.length ? saved : this.starterBooks;
    const normalized = books.map((book: Partial<LibraryBook>, index: number) =>
      this.normalizeBook(book, index)
    );

    this.saveBooks(normalized);
    return normalized;
  }

  saveBooks(books: LibraryBook[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(books));
  }

  addBook(book: Partial<LibraryBook>) {
    const books = this.getBooks();
    const normalized = this.normalizeBook(book, books.length);

    books.push(normalized);
    this.saveBooks(books);
    return normalized;
  }

  updateBook(bookId: string, changes: Partial<LibraryBook>) {
    const books = this.getBooks();
    const index = books.findIndex(book => book.id === bookId);

    if (index === -1) return null;

    const nextBook = this.normalizeBook(
      {
        ...books[index],
        ...changes
      },
      index
    );

    if (nextBook.availableCopies > nextBook.totalCopies) {
      nextBook.availableCopies = nextBook.totalCopies;
    }

    nextBook.available = nextBook.availableCopies > 0;
    books[index] = nextBook;
    this.saveBooks(books);
    return nextBook;
  }

  deleteBook(bookId: string) {
    const books = this.getBooks().filter(book => book.id !== bookId);
    this.saveBooks(books);
  }

  decreaseAvailableCopies(bookId: string, quantity = 1) {
    const books = this.getBooks();
    const book = books.find(item => item.id === bookId);

    if (!book || book.availableCopies < quantity) {
      return false;
    }

    book.availableCopies -= quantity;
    book.available = book.availableCopies > 0;
    this.saveBooks(books);
    return true;
  }

  increaseAvailableCopies(bookId: string, quantity = 1) {
    const books = this.getBooks();
    const book = books.find(item => item.id === bookId);

    if (!book) return false;

    book.availableCopies = Math.min(book.totalCopies, book.availableCopies + quantity);
    book.available = book.availableCopies > 0;
    this.saveBooks(books);
    return true;
  }

  markBorrowed(bookId: string) {
    const books = this.getBooks();
    const book = books.find(item => item.id === bookId);

    if (!book || book.availableCopies <= 0) return false;

    book.availableCopies -= 1;
    book.borrowedCopies += 1;
    book.available = book.availableCopies > 0;
    this.saveBooks(books);
    return true;
  }

  markReturned(bookId: string) {
    const books = this.getBooks();
    const book = books.find(item => item.id === bookId);

    if (!book) return false;

    book.availableCopies = Math.min(book.totalCopies, book.availableCopies + 1);
    book.borrowedCopies = Math.max(0, book.borrowedCopies - 1);
    book.available = book.availableCopies > 0;
    this.saveBooks(books);
    return true;
  }

  markSold(bookId: string, quantity: number) {
    const books = this.getBooks();
    const book = books.find(item => item.id === bookId);

    if (!book || book.availableCopies < quantity) return false;

    book.availableCopies -= quantity;
    book.soldCopies += quantity;
    book.available = book.availableCopies > 0;
    this.saveBooks(books);
    return true;
  }

  private normalizeBook(book: Partial<LibraryBook>, index: number): LibraryBook {
    const legacyAvailable = book.available === false ? 0 : 1;
    const totalCopies = this.toPositiveNumber(book.totalCopies, legacyAvailable || 5);
    const availableCopies = Math.min(
      totalCopies,
      this.toPositiveNumber(book.availableCopies, book.available === false ? 0 : totalCopies)
    );

    return {
      id: book.id || this.createId(book.title || 'book', index),
      title: book.title || 'Untitled Book',
      author: book.author || 'Unknown Author',
      category: book.category || 'General',
      description: book.description || 'No description yet.',
      price: this.toPositiveNumber(book.price, 0),
      image: book.image || `https://picsum.photos/300/400?random=${index + 20}`,
      totalCopies,
      availableCopies,
      borrowedCopies: this.toPositiveNumber(book.borrowedCopies, 0),
      soldCopies: this.toPositiveNumber(book.soldCopies, 0),
      views: this.toPositiveNumber(book.views, 0),
      rating: this.toPositiveNumber(book.rating, 5),
      createdAt: book.createdAt || new Date().toISOString(),
      available: availableCopies > 0
    };
  }

  private toPositiveNumber(value: unknown, fallback: number) {
    const numberValue = Number(value);
    return Number.isFinite(numberValue) && numberValue >= 0 ? numberValue : fallback;
  }

  private createId(title: string, index: number) {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    return `${slug || 'book'}-${Date.now()}-${index}`;
  }
}
