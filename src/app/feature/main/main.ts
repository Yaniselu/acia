import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-main',
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class Main {
  constructor(private router: Router) {}

  onProgram() {
    this.router.navigate(['/program']);
    console.log('Navigating to Program component');
  }

  onContact() {
    this.router.navigate(['/contact']);
    console.log('Navigating to Contact component');
  }
}
