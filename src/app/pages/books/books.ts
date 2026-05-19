import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-books',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksComponent implements OnInit {

  books:any[] = [];

  title='';
  author='';
  desc='';
  price=0;

  constructor(private bookService: BookService){}

  ngOnInit(){

    this.loadBooks();
  }

  loadBooks(){

    this.bookService.getBooks().subscribe((data:any)=>{
      this.books = data;
    });
  }

  addBook(){

    if(!this.title) return;

    this.bookService.addBook({
      title:this.title,
      author:this.author,
      desc:this.desc,
      price:this.price
    });

    this.title='';
    this.author='';
    this.desc='';
    this.price=0;
  }

  deleteBook(id:string){
    this.bookService.deleteBook(id);
  }
}