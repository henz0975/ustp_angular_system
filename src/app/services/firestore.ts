import { Injectable, inject } from '@angular/core';

import {
  Firestore,
  collection,
  collectionData
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {

  private firestore = inject(Firestore);

  getBooks() {
    const booksRef = collection(this.firestore, 'books');

    return collectionData(booksRef, {
      idField: 'id'
    });
  }
}