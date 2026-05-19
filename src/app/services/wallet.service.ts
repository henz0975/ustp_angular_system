import { Injectable } from '@angular/core';
import { WalletTransaction } from '../models/library.model';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private transactionKey = 'walletTransactions';
  private startingBalance = 5000;

  getUserId(user: any) {
    return user?.studentId || user?.username || user?.fullName || 'student';
  }

  getUserName(user: any) {
    return user?.fullName || user?.username || 'Student';
  }

  getBalance(user: any) {
    const key = this.getBalanceKey(user);
    const saved = localStorage.getItem(key);

    if (saved === null) {
      localStorage.setItem(key, String(this.startingBalance));
      return this.startingBalance;
    }

    const amount = Number(saved);
    return Number.isFinite(amount) ? amount : 0;
  }

  setBalance(user: any, amount: number) {
    localStorage.setItem(this.getBalanceKey(user), String(Math.max(0, amount)));
  }

  addMoney(user: any, amount: number, method: string) {
    const safeAmount = Number(amount);

    if (!Number.isFinite(safeAmount) || safeAmount <= 0) {
      return {
        ok: false,
        message: 'Enter an amount greater than 0.'
      };
    }

    const nextBalance = this.getBalance(user) + safeAmount;
    this.setBalance(user, nextBalance);
    this.addTransaction({
      id: `wallet-${Date.now()}`,
      userId: this.getUserId(user),
      userName: this.getUserName(user),
      type: 'top-up',
      amount: safeAmount,
      method,
      note: `Added money using ${method}`,
      createdAt: new Date().toISOString()
    });

    return {
      ok: true,
      message: 'Money added successfully.',
      balance: nextBalance
    };
  }

  spend(user: any, amount: number, note: string) {
    const safeAmount = Number(amount);
    const balance = this.getBalance(user);

    if (!Number.isFinite(safeAmount) || safeAmount <= 0) {
      return {
        ok: false,
        message: 'Invalid purchase amount.'
      };
    }

    if (balance < safeAmount) {
      return {
        ok: false,
        message: 'Insufficient wallet balance.'
      };
    }

    const nextBalance = balance - safeAmount;
    this.setBalance(user, nextBalance);
    this.addTransaction({
      id: `wallet-${Date.now()}`,
      userId: this.getUserId(user),
      userName: this.getUserName(user),
      type: 'purchase',
      amount: safeAmount,
      method: 'Wallet',
      note,
      createdAt: new Date().toISOString()
    });

    return {
      ok: true,
      message: 'Payment successful.',
      balance: nextBalance
    };
  }

  getTransactions(): WalletTransaction[] {
    return JSON.parse(localStorage.getItem(this.transactionKey) || '[]');
  }

  getUserTransactions(user: any) {
    const userId = this.getUserId(user);
    return this.getTransactions().filter(transaction => transaction.userId === userId);
  }

  addTransaction(transaction: WalletTransaction) {
    const transactions = this.getTransactions();
    transactions.unshift(transaction);
    localStorage.setItem(this.transactionKey, JSON.stringify(transactions));
  }

  private getBalanceKey(user: any) {
    return `walletBalance_${this.getUserId(user)}`;
  }
}
