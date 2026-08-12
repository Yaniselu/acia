import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { on } from 'events';

@Component({
  selector: 'app-program',
  imports: [],
  templateUrl: './program.html',
  styleUrl: './program.css'
})
export class Program {

    constructor(private router: Router) {}

      onInapoi() {
      console.log('Navigating back to Main component');
      this.router.navigate(['/']);

    }
  
}