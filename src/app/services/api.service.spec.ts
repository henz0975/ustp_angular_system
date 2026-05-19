import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // BOOKS
  getBooks() {
    return this.http.get(`${this.apiUrl}/books`);
  }

  addBook(book: any) {
    return this.http.post(`${this.apiUrl}/books`, book);
  }

}