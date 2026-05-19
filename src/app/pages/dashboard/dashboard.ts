import Chart from 'chart.js/auto';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book.service';
import { BorrowService } from '../../services/borrow.service';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { PurchaseService } from '../../services/purchase.service';
import { WalletService } from '../../services/wallet.service';
import {
  BorrowRecord,
  CartItem,
  LibraryBook,
  PurchaseRecord,
  WalletTransaction
} from '../../models/library.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    FormsModule,
    CommonModule
  ],

  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {

  categories = [

  'Programming',

  'Science',

  'Mathematics',

  'Engineering',

  'Technology',

  'History',

  'Fiction',

  'Education',

  'Cybersecurity',

  'Artificial Intelligence',

  'Networking',

  'Database',

  'Web Development',

  'Mobile Development',

  'Business',

  'Research',

  'Thesis',

  'Capstone',

  'Literature'

];

  users:any[] = [
  {
    fullName: 'Juan Dela Cruz',
    role: 'Student',
    studentId: '2026-0001',
    sex: 'Male',
    city: 'Bukidnon',
    profileImage: ''
  },

  {
    fullName: 'Maria Santos',
    role: 'Student',
    studentId: '2026-0002',
    sex: 'Female',
    city: 'Cagayan de Oro',
    profileImage: ''
  },

  {
    fullName: 'Kevin Reyes',
    role: 'Student',
    studentId: '2026-0003',
    sex: 'Male',
    city: 'Valencia',
    profileImage: ''
  }
];
  contactSubject = '';
  contactMessage = '';
  userSearch = '';
  messageSearch = '';
  showAnnouncementForm = false;

  announcements:any[] = JSON.parse(
  localStorage.getItem('announcements') || '[]'
);

announcementTitle = '';

announcementMessage = '';

announcementCategory = 'General';

announcementPinned = false;
  showBorrowModal = false;

onlineUsers = [
  'Juan Dela Cruz',
  'Maria Santos'
];

userMessages:any = {};

chatUsers:any[] = [];

activeChatUser:any = null;
chatSearch = '';

allMessages:any = {};

messageText = '';

borrowSearch = '';
borrowStatusFilter = 'All';
borrowStatusFilters = [
  'All',
  'Active',
  'Due Soon',
  'Overdue',
  'Returned'
];

totalFines = 0;

overdueCount = 0;

get totalUsers(){

  return this.users.length;

}

viewUser(user:any){

  this.selectedUser = user;

  this.showProfileModal = true;

}

messageUser(user:any){
  this.activePage = 'messages';
  this.newMessage =
  'Hello ' + user.fullName + '!';
}

removeUser(user:any){

  this.users =
  this.users.filter(
    (u:any) => u !== user
  );

}
// =========================
// MESSAGE SYSTEM
// =========================

conversations = [
  {
    id: 1,
    name: 'Library Support',
    role: 'Support Team',
    avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712109.png',
    unread: 2,
    online: true
  },

  {
    id: 2,
    name: 'Admin Office',
    role: 'Administrator',
    avatar: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    unread: 0,
    online: false
  }
];

selectedConversation = this.conversations[0];

notifications = [
  '📚 New books added',
  '⏰ Borrow due tomorrow',
  '📢 New announcement posted'
];

quickReplies = [
  'Hello!',
  'Thank you!',
  'Can I borrow this book?',
  'I need assistance.'
];

ticketTitle = '';
ticketMessage = '';

tickets: any[] = [];

selectedFileName = '';
messages:any[] = [];

newMessage = '';

  borrowedBooks: BorrowRecord[] = [];
  cartBooks: CartItem[] = [];
  purchaseRecords: PurchaseRecord[] = [];
  walletBalance = 0;
  walletTransactions: WalletTransaction[] = [];
  showWalletModal = false;
  topUpAmount: any = '';
  topUpMethod = 'Demo Top-Up';
  walletMethods = [
    'Demo Top-Up',
    'Cash',
    'GCash',
    'Card'
  ];

chart: any;
showLoader = true;
currentUser: any = null;
showProfileModal = false;
selectedUser: any = null;

defaultMaleAvatar =
'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';

defaultFemaleAvatar =
'https://cdn-icons-png.flaticon.com/512/6997/6997662.png';
isAdmin = false;
borrowerName = '';
borrowerId = '';

selectedBook:any = null;

  get filteredBooks() {
    
  return this.books.filter(book => {

    const search =
      (this.catalogSearch || this.searchText || '')
      .toLowerCase();

    const matchSearch =

      (book.title || '').toLowerCase().includes(
        search
      ) ||

      (book.author || '').toLowerCase().includes(
        search
      ) ||

      (book.category || '').toLowerCase().includes(
        search
      );

    const matchCategory =

      this.selectedCategory === 'All' ||

      book.category === this.selectedCategory;

    return matchSearch && matchCategory;

  });

}

get filteredUsers() {

  return this.users.filter((user: any) => {

    const fullName =
      (user.fullName || '').toLowerCase();

    const username =
      (user.username || '').toLowerCase();

    const studentId =
      (user.studentId || '').toLowerCase();

    const search =
      this.userSearch.toLowerCase();

    return (
      fullName.includes(search) ||
      username.includes(search) ||
      studentId.includes(search)
    );

  });

}
get filteredChatUsers(){

  return this.users.filter((user:any)=>{

    const fullName =
      (user.fullName || '')
      .toLowerCase();

    const username =
      (user.username || '')
      .toLowerCase();

    const search =
      this.chatSearch.toLowerCase();

    return (

      fullName.includes(search) ||

      username.includes(search)

    );

  });

}
openChat(user:any){

  this.activePage = 'messages';

  this.activeChatUser = user;

 const currentUsername =

  this.currentUser?.username ||

  this.currentUser?.fullName;

const targetUsername =

  user?.username ||

  user?.fullName;

  const roomId =
    [currentUsername, targetUsername]
    .sort()
    .join('_');

  const saved =
    localStorage.getItem(
      'messages_' + roomId
    );

  this.messages =
    saved ? JSON.parse(saved) : [];

}
get filteredBorrowedBooks() {

  const search =
    this.borrowSearch.toLowerCase();

  return this.visibleBorrowRecords.filter(b => {

    const matchSearch =
      (b.borrower || '').toLowerCase().includes(search) ||
      (b.bookTitle || '').toLowerCase().includes(search);

    const status =
      this.getBorrowStatus(b);

    const matchStatus =
      this.borrowStatusFilter === 'All' ||
      status === this.borrowStatusFilter ||
      (
        this.borrowStatusFilter === 'Active' &&
        status === 'Due Today'
      );

    return matchSearch && matchStatus;

  });

}

get activeBorrowedBooks() {
  return this.borrowedBooks.filter(record => record.status === 'borrowed');
}

get visibleBorrowedBooks() {
  if (this.isAdmin) {
    return this.activeBorrowedBooks;
  }

  const userId = this.getCurrentUserId();

  return this.activeBorrowedBooks.filter(
    record => record.borrowerId === userId || record.borrower === this.currentUser?.fullName
  );
}

get visibleBorrowRecords() {
  if (this.isAdmin) {
    return this.borrowedBooks;
  }

  const userId = this.getCurrentUserId();

  return this.borrowedBooks.filter(
    record => record.borrowerId === userId || record.borrower === this.currentUser?.fullName
  );
}

get activeVisibleBorrowRecords() {
  return this.visibleBorrowRecords.filter(record => record.status === 'borrowed');
}

get dueSoonBorrowRecords() {
  return this.activeVisibleBorrowRecords.filter(record => {
    const days = this.getDaysLeft(record);
    return days >= 0 && days <= 2;
  });
}

get overdueBorrowRecords() {
  return this.activeVisibleBorrowRecords.filter(record => this.getDaysLeft(record) < 0);
}

get returnedTodayRecords() {
  const today =
    new Date().toDateString();

  return this.visibleBorrowRecords.filter(
    record =>
      record.status === 'returned' &&
      record.returnedAt &&
      new Date(record.returnedAt).toDateString() === today
  );
}

get totalCopies() {
  return this.books.reduce((total, book) => total + (Number(book.totalCopies) || 0), 0);
}

get totalAvailableCopies() {
  return this.books.reduce((total, book) => total + (Number(book.availableCopies) || 0), 0);
}

get totalBorrowedCopies() {
  return this.books.reduce((total, book) => total + (Number(book.borrowedCopies) || 0), 0);
}

get totalSoldCopies() {
  return this.books.reduce((total, book) => total + (Number(book.soldCopies) || 0), 0);
}

get lowStockBooks() {
  return this.books.filter(book => book.availableCopies > 0 && book.availableCopies <= 2);
}

get cartTotal() {
  return this.cartBooks.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0
  );
}

get cartItemCount() {
  return this.cartBooks.reduce((total, item) => total + Number(item.quantity), 0);
}

get totalSales() {
  return this.purchaseRecords.reduce((total, purchase) => total + purchase.total, 0);
}

get userPurchaseRecords() {
  const userId = this.getCurrentUserId();
  return this.purchaseRecords.filter(purchase => purchase.buyerId === userId);
}

get userWalletTransactions() {
  const userId = this.getCurrentUserId();
  return this.walletTransactions.filter(transaction => transaction.userId === userId);
}

get totalTopUps() {
  return this.walletTransactions
    .filter(transaction => transaction.type === 'top-up')
    .reduce((total, transaction) => total + transaction.amount, 0);
}

get balanceAfterCheckout() {
  return this.walletBalance - this.cartTotal;
}

get topUpPreviewBalance() {
  const amount = Number(this.topUpAmount) || 0;
  return this.walletBalance + amount;
}
sidebarOpen = false;

toggleMenu() {
  this.sidebarOpen = !this.sidebarOpen;
}

activePage = 'home';
showModal = false;
changePage(page: string) {
  this.activePage = page;
}
publishAnnouncement(){

  if(
    !this.announcementTitle ||
    !this.announcementMessage
  ){
    alert('Please complete announcement details.');
    return;
  }

  const announcement = {

    id: Date.now(),

    title: this.announcementTitle,

    message: this.announcementMessage,

    category: this.announcementCategory,

    pinned: this.announcementPinned,

    author: this.currentUser?.fullName,

    createdAt: new Date()

  };

  this.announcements.unshift(
    announcement
  );

  localStorage.setItem(
    'announcements',
    JSON.stringify(this.announcements)
  );

  this.announcementTitle = '';
  this.announcementMessage = '';
  this.announcementCategory = 'General';
  this.announcementPinned = false;

  alert('Announcement published!');
}

deleteAnnouncement(id:number){

  this.announcements =
  this.announcements.filter(
    a => a.id !== id
  );

  localStorage.setItem(
    'announcements',
    JSON.stringify(this.announcements)
  );

}
  searchText = '';

  bookTitle = '';
  bookAuthor = '';
  bookImage = '';

  catalogSearch = '';

showReadModal = false;
selectedReadBook:any = null;

readingProgress = 0;

darkReaderMode = false;

books: LibraryBook[] = [];

openReadModal(book:any){

  this.selectedBook = book;

  this.showReadModal = true;

}
openBookReader(book:any){

  const borrowed =
  this.borrowedBooks.find(

    (b:any)=>

    b.bookId === book.id &&
    b.status === 'borrowed'

  );

  if(!borrowed){

    alert(
      'Borrow this book first'
    );

    return;

  }

  this.selectedReadBook = book;

  this.readingProgress = 15;

  this.showReadModal = true;

}
toggleReaderTheme(){

  this.darkReaderMode =
  !this.darkReaderMode;

}
closeBookReader(){

  this.showReadModal = false;

  this.selectedReadBook = null;

}

closeReadModal(){

  this.showReadModal = false;

}

borrowBook(book:any){

  const result =
    this.borrowService.borrowBook(
      book,
      this.currentUser
    );

  if(!result.ok){
    alert(result.message);
    return;
  }

  this.refreshLibraryData();
  this.closeReadModal();

  alert(result.message);

}

viewBook(book:any){

  book.views++;

  this.selectedBookData = book;

  this.showBookModal = true;

  localStorage.setItem(
    'books',
    JSON.stringify(this.books)
  );

}

editBook(book:any){

  const index =
    this.books.indexOf(book);

  this.editingBookIndex = index;

  this.bookTitle = book.title;

  this.bookAuthor = book.author;

  this.bookPrice = book.price;

  this.bookCopies = book.totalCopies;

  this.bookCategory = book.category;

  this.bookDescription =
    book.description;

  this.previewImage =
    book.image;

  this.showAddBookModal = true;

}
saveEditedBook(){

  if(
    this.editingBookIndex === null
  ) return;

  const currentBook =
    this.books[this.editingBookIndex];

  const nextTotalCopies =
    Math.max(0, Number(this.bookCopies) || 0);

  const copyDifference =
    nextTotalCopies - currentBook.totalCopies;

  this.bookService.updateBook(
    currentBook.id,
    {
      title:this.bookTitle,
      author:this.bookAuthor,
      category:this.bookCategory,
      description:this.bookDescription,
      price:Number(this.bookPrice) || 0,
      image:this.previewImage || currentBook.image,
      totalCopies:nextTotalCopies,
      availableCopies:Math.max(
        0,
        currentBook.availableCopies + copyDifference
      )
    }
  );

  this.refreshLibraryData();

  this.showAddBookModal = false;

  this.resetBookForm();

  this.editingBookIndex = null;

  alert('Book updated!');

}
openAddBookModal(){

  this.resetBookForm();
  this.editingBookIndex = null;
  this.showAddBookModal = true;

}

  showAddBookModal = false;

showBookModal = false;

selectedBookData: any = null;
showBorrowDetailModal = false;
selectedBorrowRecord: BorrowRecord | null = null;
notifiedBorrowIds: string[] = [];

selectedCategory = 'All';

favorites: string[] = [];

bookDescription = '';

bookCategory = '';

bookPrice:any = '';

bookCopies:any = 1;

previewImage = '';

editingBookIndex:number | null = null;

  constructor(
  private bookService: BookService,
  private borrowService: BorrowService,
  private cartService: CartService,
  private purchaseService: PurchaseService,
  private walletService: WalletService,
  private api: ApiService
) {}

  ngOnInit(): void {

    this.cartBooks = this.cartService.getCart();

    this.purchaseRecords =
      this.purchaseService.getPurchases();

  this.currentUser = JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

  this.walletBalance =
    this.walletService.getBalance(this.currentUser);

  this.walletTransactions =
    this.walletService.getTransactions();

  if (
  this.currentUser &&
  !this.currentUser.profileImage
) {

  this.currentUser.profileImage =
    this.currentUser.sex === 'female'
      ? this.defaultFemaleAvatar
      : this.defaultMaleAvatar;

}

  this.isAdmin =
    this.currentUser?.role === 'admin';
    
  this.users = JSON.parse(
  localStorage.getItem('users') || '[]'
);

  this.selectedUser = this.currentUser;

  this.loadBooks();

    this.loadBorrowedBooks();

this.refreshStats();

  this.createChart();

  setTimeout(() => {

  this.createBorrowChart();

}, 500);

  this.favorites = JSON.parse(
  localStorage.getItem('favorites') || '[]'
);

  this.notifiedBorrowIds = JSON.parse(
    localStorage.getItem('notifiedBorrowIds') || '[]'
  );

}

  loadBooks() {

  this.books =
    this.bookService.getBooks();

}
loadBorrowedBooks() {

  this.borrowedBooks =
    this.borrowService.getBorrowedBooks();

}

refreshLibraryData(){

  this.loadBooks();

  this.loadBorrowedBooks();

  this.cartBooks =
    this.cartService.getCart();

  this.purchaseRecords =
    this.purchaseService.getPurchases();

  this.walletBalance =
    this.walletService.getBalance(this.currentUser);

  this.walletTransactions =
    this.walletService.getTransactions();

  this.refreshStats();

}

refreshStats(){

  this.overdueCount =
    this.overdueBorrowRecords.length;

  this.totalFines =
    this.activeVisibleBorrowRecords.reduce(
      (total, b) =>
        total + this.calculateFine(b.dueDate),
      0
    );

}

returnBook(recordOrIndex: BorrowRecord | number) {

  const record =
    typeof recordOrIndex === 'number'
      ? this.filteredBorrowedBooks[recordOrIndex]
      : recordOrIndex;

  if(!record) return;

  const returned =
    this.borrowService.returnBook(record.id);

  if(returned){
    this.refreshLibraryData();
    alert('Book returned successfully.');
  }

}

isOverdue(dueDate: string): boolean {

  return new Date(dueDate) < new Date();

}

getDaysLeft(record: BorrowRecord){

  const due =
    new Date(record.dueDate);

  const today =
    new Date();

  due.setHours(23, 59, 59, 999);
  today.setHours(0, 0, 0, 0);

  return Math.ceil(
    (due.getTime() - today.getTime()) /
    (1000 * 60 * 60 * 24)
  );

}

getDaysLabel(record: BorrowRecord){

  if(record.status === 'returned'){
    return 'Returned';
  }

  const days =
    this.getDaysLeft(record);

  if(days < 0){
    return Math.abs(days) + ' day(s) overdue';
  }

  if(days === 0){
    return 'Due today';
  }

  if(days <= 2){
    return days + ' day(s) left';
  }

  return days + ' days left';

}

getBorrowStatus(record: BorrowRecord){

  if(record.status === 'returned'){
    return 'Returned';
  }

  const days =
    this.getDaysLeft(record);

  if(days < 0){
    return 'Overdue';
  }

  if(days === 0){
    return 'Due Today';
  }

  if(days <= 2){
    return 'Due Soon';
  }

  return 'Active';

}

getBorrowStatusClass(record: BorrowRecord){

  const status =
    this.getBorrowStatus(record);

  return {
    'borrow-status-active': status === 'Active',
    'borrow-status-soon': status === 'Due Soon' || status === 'Due Today',
    'borrow-status-overdue': status === 'Overdue',
    'borrow-status-returned': status === 'Returned'
  };

}

getDueProgress(record: BorrowRecord){

  if(record.status === 'returned'){
    return 100;
  }

  const borrowedAt =
    new Date(record.borrowedAt).getTime();

  const dueAt =
    new Date(record.dueDate).getTime();

  const now =
    Date.now();

  const total =
    dueAt - borrowedAt;

  if(total <= 0){
    return 100;
  }

  const progress =
    ((now - borrowedAt) / total) * 100;

  return Math.min(100, Math.max(8, Math.round(progress)));

}

getBorrowBookImage(record: BorrowRecord){

  return (
    this.books.find(book => book.id === record.bookId)?.image ||
    this.books.find(book => book.title === record.bookTitle)?.image ||
    'https://picsum.photos/300/400?random=99'
  );

}

viewBorrowBook(record: BorrowRecord){

  this.selectedBorrowRecord = record;

  this.showBorrowDetailModal = true;

}

closeBorrowDetails(){

  this.showBorrowDetailModal = false;

  this.selectedBorrowRecord = null;

}

openBorrowBookPreview(record: BorrowRecord | null){

  if(!record) return;

  const book =
    this.books.find(item => item.id === record.bookId) ||
    this.books.find(item => item.title === record.bookTitle);

  if(book){
    this.closeBorrowDetails();
    this.openReadModal(book);
  }

}

messageBorrower(record: BorrowRecord){

  this.activePage = 'messages';

  this.newMessage =
    'Hello ' + record.borrower +
    ', reminder for "' + record.bookTitle + '".';

}

markBorrowerNotified(record: BorrowRecord){

  if(this.notifiedBorrowIds.includes(record.id)){
    this.notifiedBorrowIds =
      this.notifiedBorrowIds.filter(id => id !== record.id);

    localStorage.setItem(
      'notifiedBorrowIds',
      JSON.stringify(this.notifiedBorrowIds)
    );

    alert(
      'Reminder removed. The record is back to Notify.'
    );

    return;
  }

  this.notifiedBorrowIds.push(record.id);

  localStorage.setItem(
    'notifiedBorrowIds',
    JSON.stringify(this.notifiedBorrowIds)
  );

  this.newMessage =
    'Reminder: ' + record.bookTitle +
    ' is ' + this.getDaysLabel(record) + '.';

  alert(
    'Reminder noted for ' +
    record.borrower +
    '. The record now shows Notified.'
  );

}

isBorrowerNotified(record: BorrowRecord){

  return this.notifiedBorrowIds.includes(record.id);

}

calculateFine(dueDate: string): number {

  const due = new Date(dueDate);

  const today = new Date();

  const diffTime =
    today.getTime() - due.getTime();

  const diffDays = Math.floor(
    diffTime / (1000 * 60 * 60 * 24)
  );

  return diffDays > 0
    ? diffDays * 10
    : 0;

}

createChart() {

  const totalBooks =
    this.totalCopies;

  const borrowedBooks =
    this.totalBorrowedCopies;

  const availableBooks =
    this.totalAvailableCopies;

  this.chart = new Chart('libraryChart', {

    type: 'bar',

    data: {

      labels: [
        'Total',
        'Borrowed',
        'Available'
      ],

      datasets: [{

        label: 'Library Statistics',

        data: [
          totalBooks,
          borrowedBooks,
          availableBooks
        ]

      }]

    }

  });

}
createBorrowChart() {

  new Chart('borrowChart', {

    type: 'line',

    data: {

      labels: [
        'Mon',
        'Tue',
        'Wed',
        'Thu',
        'Fri',
        'Sat',
        'Sun'
      ],

      datasets: [{

        label: 'Borrow Activity',

        data: [
          4,
          7,
          5,
          10,
          8,
          6,
          12
        ],

        tension: .4

      }]

    }

  });

}

addBook() {

  if (

    !this.bookTitle ||

    !this.bookAuthor ||

    !this.bookCategory ||

    !this.bookDescription ||

    !this.bookPrice ||

    !this.bookCopies

  ) {

    alert(
      'Please complete all fields.'
    );

    return;

  }

  this.bookService.addBook({
    title: this.bookTitle,
    author: this.bookAuthor,
    category: this.bookCategory,
    description: this.bookDescription,
    price: Number(this.bookPrice) || 0,
    image:
      this.previewImage ||
      'https://picsum.photos/300/400?random=' +
      Math.floor(Math.random() * 1000),
    totalCopies: Math.max(1, Number(this.bookCopies) || 1),
    availableCopies: Math.max(1, Number(this.bookCopies) || 1),
    borrowedCopies: 0,
    soldCopies: 0
  });

  this.refreshLibraryData();

  alert('Book Added Successfully');

  this.bookTitle = '';

  this.bookAuthor = '';

  this.bookCategory = '';

  this.bookDescription = '';

  this.bookPrice = '';

  this.bookCopies = 1;

  this.previewImage = '';

  this.showAddBookModal = false;

}
resetBookForm(){

  this.bookTitle = '';
  this.bookAuthor = '';
  this.bookPrice = '';
  this.bookCopies = 1;
  this.bookDescription = '';
  this.bookCategory = '';

  this.previewImage = '';

}
  deleteBook(book:any){

  const confirmDelete =
    confirm(
      'Delete this book?'
    );

  if(!confirmDelete) return;

  this.bookService.deleteBook(book.id);

  this.refreshLibraryData();

}

  logout() {

    localStorage.removeItem('currentUser');

    window.location.href = '/login';
  }
toggleTheme() {
  document.body.classList.toggle('dark');
}

setAccent(color: string) {
  document.documentElement.style.setProperty(
    '--accent',
    color
  );
}

setLanguage(lang: string) {
  alert('Language set to ' + lang + '.');
}

showFeatureMessage(feature: string) {
  alert(feature + ' action completed in demo mode.');
}

scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

resetDemo() {
  localStorage.clear();
  location.reload();
}

exportAllData() {
  const data = {
    books: this.books,
    borrowed: this.borrowedBooks,
    cart: this.cartBooks,
    purchases: this.purchaseRecords
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: 'application/json' }
  );

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement('a');

  a.href = url;
  a.download = 'library-data.json';

  a.click();

  window.URL.revokeObjectURL(url);
}

closeModal() {

  const modal =
    document.getElementById('modal');

  if (modal) {
    modal.style.display = 'none';
  }

}

onProfileImageSelected(event: any) {

  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {

    this.currentUser.profileImage =
      reader.result as string;

    localStorage.setItem(
      'currentUser',
      JSON.stringify(this.currentUser)
    );

    const users = JSON.parse(
      localStorage.getItem('users') || '[]'
    );

    const index = users.findIndex(
      (u: any) =>
        u.username === this.currentUser.username
    );

    if (index !== -1) {

      users[index] = this.currentUser;

      localStorage.setItem(
        'users',
        JSON.stringify(users)
      );

    }

  };

  reader.readAsDataURL(file);

}
openProfile() {

  this.selectedUser = this.currentUser;

  this.showProfileModal = true;

}

closeProfileModal() {

  this.showProfileModal = false;

}

defaultAvatar(gender: string) {

  if (gender === 'Female') {

    return 'https://cdn-icons-png.flaticon.com/512/6997/6997662.png';

  }

  return 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';

}

saveProfile() {

  const users = JSON.parse(
    localStorage.getItem('users') || '[]'
  );

  const index = users.findIndex(
    (u: any) =>
      u.username === this.currentUser.username
  );

  if (index !== -1) {

    users[index] = this.selectedUser;

    localStorage.setItem(
      'users',
      JSON.stringify(users)
    );

    localStorage.setItem(
      'currentUser',
      JSON.stringify(this.selectedUser)
    );

    this.currentUser = this.selectedUser;

    alert('Profile Updated');

  }
setTimeout(() => {

  this.showLoader = false;

}, 2500);

setTimeout(() => {

  const loader =
    document.getElementById('loading-screen');

  if (loader) {

    loader.classList.add('hide-loader');

    setTimeout(() => {
      loader.remove();
    }, 600);

  }

}, 1500);

}
sendMessage(){

  if(
    !this.newMessage.trim() ||
    !this.activeChatUser
  ) return;

  const currentUsername =

  this.currentUser?.username ||

  this.currentUser?.fullName;

const targetUsername =

  this.activeChatUser?.username ||

  this.activeChatUser?.fullName;

  const roomId =

    [currentUsername, targetUsername]
    .sort()
    .join('_');

  const savedMessages =

    JSON.parse(

      localStorage.getItem(
        'messages_' + roomId
      ) || '[]'

    );

  savedMessages.push({

    text:this.newMessage,

    sender:currentUsername,

    receiver:targetUsername,

    time:new Date()
    .toLocaleTimeString([],{

      hour:'2-digit',
      minute:'2-digit'

    })

  });

  localStorage.setItem(

    'messages_' + roomId,

    JSON.stringify(savedMessages)

  );

  this.messages = savedMessages;

  this.newMessage = '';

}
selectConversation(convo: any) {

  this.selectedConversation = convo;

  convo.unread = 0;

}

sendQuickReply(text: string) {

  this.newMessage = text;

  this.sendMessage();

}

createTicket() {

  if (!this.ticketTitle || !this.ticketMessage) {

    alert('Complete fields');

    return;

  }

  this.tickets.push({

    title: this.ticketTitle,
    message: this.ticketMessage,
    status: 'Pending',
    date: new Date()

  });

  this.ticketTitle = '';
  this.ticketMessage = '';

  alert('Ticket Submitted');

}

onFileSelected(event: any) {

  const file = event.target.files[0];

  if (file) {

    this.selectedFileName = file.name;

  }

}
onBookImageSelected(event:any){

  const file =
    event.target.files[0];

  if(!file) return;

  const reader =
    new FileReader();

  reader.onload = () => {

    this.previewImage =
      reader.result as string;

  };

  reader.readAsDataURL(file);

}
toggleFavorite(book: any) {

  const index =
    this.favorites.indexOf(book.title);

  if (index === -1) {

    this.favorites.push(book.title);

  } else {

    this.favorites.splice(index, 1);

  }

  localStorage.setItem(
    'favorites',
    JSON.stringify(this.favorites)
  );

}
openBookModal(book: any) {

  this.selectedBookData = book;

  this.showBookModal = true;

}

closeBookModal() {

  this.showBookModal = false;

}
sendContactMessage(){

  if(
    !this.contactSubject ||
    !this.contactMessage
  ){

    alert('Please complete the form.');

    return;

  }

  alert(
    'Message sent successfully!'
  );

  this.contactSubject = '';
  this.contactMessage = '';

}

openSupportChat(name:string){

  this.activePage = 'messages';

  this.newMessage =
  'Replying to ' + name;

}
addToCart(book:any){

  if(book.availableCopies <= 0){
    alert('This book is out of stock.');
    return;
  }

  const existing =
    this.cartBooks.find(
      item => item.bookId === book.id
    );

  if(existing && existing.quantity >= book.availableCopies){
    alert('You already added all available copies to cart.');
    return;
  }

  this.cartBooks =
    this.cartService.addToCart(book);

  alert(
    book.title +
    ' added to cart'
  );

}

updateCartQuantity(item:CartItem, quantity:any){

  const book =
    this.books.find(
      record => record.id === item.bookId
    );

  const nextQuantity =
    Math.max(1, Number(quantity) || 1);

  if(book && nextQuantity > book.availableCopies){
    alert('Only ' + book.availableCopies + ' copies available.');
    this.cartBooks =
      this.cartService.updateQuantity(
        item.bookId,
        book.availableCopies
      );
    return;
  }

  this.cartBooks =
    this.cartService.updateQuantity(
      item.bookId,
      nextQuantity
    );

}

removeFromCart(item:CartItem){

  this.cartBooks =
    this.cartService.removeFromCart(item.bookId);

}

checkoutCart(){

  const checkoutTotal =
    this.cartTotal;

  if(this.cartBooks.length === 0){
    alert('Your cart is empty.');
    return;
  }

  if(this.walletBalance < checkoutTotal){
    alert('Insufficient wallet balance. Add money before buying books.');
    this.openWalletModal();
    return;
  }

  const result =
    this.purchaseService.checkout(
      this.cartBooks,
      this.currentUser
    );

  if(!result.ok){
    alert(result.message);
    return;
  }

  const payment =
    this.walletService.spend(
      this.currentUser,
      checkoutTotal,
      'Book purchase'
    );

  if(!payment.ok){
    alert(payment.message);
    return;
  }

  this.cartService.clearCart();
  this.refreshLibraryData();

  alert(
    'Purchase successful. Total: ₱' +
    checkoutTotal
  );

}

openWalletModal(){

  this.topUpAmount = '';
  this.topUpMethod = 'Demo Top-Up';
  this.showWalletModal = true;

}

closeWalletModal(){

  this.showWalletModal = false;

}

addWalletMoney(){

  const result =
    this.walletService.addMoney(
      this.currentUser,
      Number(this.topUpAmount),
      this.topUpMethod
    );

  if(!result.ok){
    alert(result.message);
    return;
  }

  this.refreshLibraryData();
  this.closeWalletModal();
  alert(result.message);

}

getStockLabel(book:LibraryBook){

  if(book.availableCopies <= 0){
    return 'Out of Stock';
  }

  if(book.availableCopies <= 2){
    return 'Low Stock';
  }

  return 'Available';

}

getStockClass(book:LibraryBook){

  if(book.availableCopies <= 0){
    return 'stock-out';
  }

  if(book.availableCopies <= 2){
    return 'stock-low';
  }

  return 'stock-ok';

}

getCurrentUserId(){

  return (
    this.currentUser?.studentId ||
    this.currentUser?.username ||
    this.currentUser?.fullName ||
    'student'
  );

}
}
