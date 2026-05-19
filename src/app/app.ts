import { Component } from '@angular/core';
import { FirestoreService } from './services/firestore';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html'
})
export class AppComponent {

  books: any[] = [];

  constructor(private fs: FirestoreService) {}

  ngOnInit() {
    this.fs.getBooks().subscribe((data: any[]) => {
      this.books = data;
    });
  }
}