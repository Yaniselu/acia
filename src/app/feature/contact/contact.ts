import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.html', 
  styleUrls: ['./contact.css'], 
  imports: [
    CommonModule,
    FormsModule
  ]
})


export class Contact {
  showModal = false;
  showPhonePopover = false;
  showEmailForm = false;
  senderEmail = '';
  message = '';

  openContactOptions() {
    this.showModal = true;
  }

  closeModal(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal')) {
      this.showModal = false;
    }
  }

  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }

  selectContactMethod(method: string) {
    this.showModal = false;
    if (method === 'phone') {
      this.showPhonePopover = true;
    } else if (method === 'email') {
      this.showEmailForm = true;
    }
  }

  closePhonePopover() {
    this.showPhonePopover = false;
  }

  makeCall() {
    window.location.href = 'tel:+40773869303';
    this.closePhonePopover();
  }

  closeEmailForm() {
    this.showEmailForm = false;
    this.senderEmail = '';
    this.message = '';
  }

  sendEmail() {
    if (this.senderEmail && this.message) {
      console.log('Email trimis de:', this.senderEmail, 'Mesaj:', this.message);
      alert('Mesajul a fost trimis cu succes! (Simulare)');
      this.closeEmailForm();
    } else {
      alert('Te rog completează toate câmpurile!');
    }
  }

  constructor(private router: Router) {}

  onInapoi() {
    this.router.navigate(['']);
    console.log('Navigare înapoi');
  }
}