import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuComponent } from "../menu/menu.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, MenuComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  showCard: boolean = true;

  constructor(private router: Router) {}

  closeCard() {
    this.showCard = false;
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
  
  logout() {
    this.router.navigate(['/login']); 
  }
  

}
