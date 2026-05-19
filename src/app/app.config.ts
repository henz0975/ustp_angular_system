import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideHttpClient }
from '@angular/common/http';

import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: "AIzaSyAxbId6uJ_2f4Sfzi6eznc2tCJe2r3IMpU",
  authDomain: "ustp-library.firebaseapp.com",
  projectId: "ustp-library",
  storageBucket: "ustp-library.firebasestorage.app",
  messagingSenderId: "1083430690433",
  appId: "1:1083430690433:web:df3db5768e91e910af7780"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideHttpClient()
  ]
};