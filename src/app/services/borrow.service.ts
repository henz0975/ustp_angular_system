import { Injectable } from '@angular/core';
import { BorrowRecord, LibraryBook } from '../models/library.model';
import { BookService } from './book.service';

@Injectable({
  providedIn: 'root'
})
export class BorrowService {
  private storageKey = 'borrowedBooks';

  constructor(private bookService: BookService) {}

  getBorrowedBooks(): BorrowRecord[] {
    const records = JSON.parse(localStorage.getItem(this.storageKey) || '[]');

    return records.map((record: Partial<BorrowRecord>, index: number) =>
      this.normalizeBorrowRecord(record, index)
    );
  }

  saveBorrowedBooks(records: BorrowRecord[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(records));
  }

  borrowBook(book: LibraryBook, user: any) {
    const activeRecords = this.getBorrowedBooks().filter(
      record =>
        record.status === 'borrowed' &&
        record.borrowerId === this.getUserId(user)
    );

    if (activeRecords.length >= 3) {
      return {
        ok: false,
        message: 'Borrow limit reached. Maximum of 3 active borrowed books only.'
      };
    }

    if (!this.bookService.markBorrowed(book.id)) {
      return {
        ok: false,
        message: 'No available copies left for this book.'
      };
    }

    const records = this.getBorrowedBooks();
    const record: BorrowRecord = {
      id: `borrow-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      borrower: user?.fullName || user?.username || 'Student',
      borrowerId: this.getUserId(user),
      borrowedAt: new Date().toISOString(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'borrowed'
    };

    records.push(record);
    this.saveBorrowedBooks(records);

    return {
      ok: true,
      message: `You borrowed ${book.title}.`,
      record
    };
  }

  returnBook(recordId: string) {
    const records = this.getBorrowedBooks();
    const record = records.find(item => item.id === recordId);

    if (!record || record.status === 'returned') {
      return false;
    }

    record.status = 'returned';
    record.returnedAt = new Date().toISOString();
    this.bookService.markReturned(record.bookId);
    this.saveBorrowedBooks(records);
    return true;
  }

  private normalizeBorrowRecord(record: Partial<BorrowRecord>, index: number): BorrowRecord {
    const legacyRecord = record as Partial<BorrowRecord> & { book?: string };

    return {
      id: record.id || `borrow-legacy-${index}`,
      bookId: record.bookId || record.bookTitle || legacyRecord.book || `legacy-book-${index}`,
      bookTitle: record.bookTitle || legacyRecord.book || 'Untitled Book',
      borrower: record.borrower || 'Student',
      borrowerId: record.borrowerId || record.borrower || 'student',
      borrowedAt: record.borrowedAt || new Date().toISOString(),
      dueDate: record.dueDate || new Date().toISOString(),
      returnedAt: record.returnedAt,
      status: record.status || 'borrowed'
    };
  }

  private getUserId(user: any) {
    return user?.studentId || user?.username || user?.fullName || 'student';
  }
}
