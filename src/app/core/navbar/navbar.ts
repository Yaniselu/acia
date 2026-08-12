import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

    constructor(private router: Router) {}

  onHome() {
    console.log('Navigating to Home component');
    this.router.navigate(['/']);
  }

  onReviews() {
    console.log('Navigating to Reviews component');
    this.router.navigate(['/reviews']);
  }

  onAbonament() {
    console.log('Navigating to Abonament component');
    this.router.navigate(['/abonament']);
  }

  onContact() {
    console.log('Navigating to Contact component');
    this.router.navigate(['/contact']);
  }
    onProgram() {
    this.router.navigate(['/program']);
    console.log('Navigating to Program component');
  }
}
