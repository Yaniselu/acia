import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { collection, getDocs, addDoc, query, where, getFirestore } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';

import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
;

// Initialize Firebase app & Firestore
const firebaseApp = initializeApp(environment.firebaseConfig);
const db = getFirestore(firebaseApp);

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './reviews.html',
  styleUrls: ['./reviews.css']
})
export class Reviews {
  reviewForm: FormGroup;
  reviews: any[] = [];
  reviewSubmitted = false;

  private fb = inject(FormBuilder);

  constructor() {
    this.reviewForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      rating: [null, Validators.required],
      comment: ['', Validators.required]
    });

    // Execută doar în browser, nu pe server (evită erori la build SSR)
    if (typeof window !== 'undefined') {
      this.loadReviews();
    }
  }

  async loadReviews() {
    try {
      const snapshot = await getDocs(collection(db, 'reviews'));
      this.reviews = snapshot.docs.map(doc => doc.data());
    } catch (error) {
      console.error('Eroare la încărcarea recenziilor:', error);
    }
  }

  async submitReview() {
    if (this.reviewForm.invalid) return;

    const { name, email, rating, comment } = this.reviewForm.value;

    try {
      // Verifică dacă există deja un review de la acest email
      const existingQuery = query(collection(db, 'reviews'), where('email', '==', email));
      const existing = await getDocs(existingQuery);

      if (!existing.empty) {
        alert('Ai trimis deja un review. Mulțumim!');
        return;
      }

      await addDoc(collection(db, 'reviews'), {
        name,
        email,
        rating,
        comment,
        timestamp: new Date()
      });

      this.reviewSubmitted = true;
      this.reviewForm.reset();
      this.loadReviews();
    } catch (error) {
      console.error('Eroare la trimiterea review-ului:', error);
    }
  }
}
