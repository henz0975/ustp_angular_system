export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string;
  price: number;
  image: string;
  totalCopies: number;
  availableCopies: number;
  borrowedCopies: number;
  soldCopies: number;
  views: number;
  rating: number;
  createdAt: string;
  available: boolean;
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  borrower: string;
  borrowerId: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt?: string;
  status: 'borrowed' | 'returned';
}

export interface CartItem {
  bookId: string;
  title: string;
  author: string;
  price: number;
  image: string;
  quantity: number;
}

export interface PurchaseRecord {
  id: string;
  buyer: string;
  buyerId: string;
  items: CartItem[];
  total: number;
  purchasedAt: string;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  userName: string;
  type: 'top-up' | 'purchase';
  amount: number;
  method: string;
  note: string;
  createdAt: string;
}
