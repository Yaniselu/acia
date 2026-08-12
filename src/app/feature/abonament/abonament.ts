import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-abonament',
  imports: [],
  templateUrl: './abonament.html',
  styleUrl: './abonament.css'
})
export class Abonament {

  constructor(private router: Router) {}  
  
  onInscriere() {
    this.router.navigate(['/contact']);
    console.log('Navigating to Inscriere component');
  }

  onInapoi() {
    this.router.navigate(['/']);
    console.log('Navigating back to Main component');
  }

  
}
