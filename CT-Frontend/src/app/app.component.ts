import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  userName = localStorage.getItem('userName') || 'User';
  showProfileMenu = false;

  constructor(private router: Router) {}

  showNavbar(): boolean {
    return this.router.url !== '/' && this.router.url !== '/login' && this.router.url !== '/register';
  }

  toggleProfileMenu(event: Event) {
    event.stopPropagation();
    this.showProfileMenu = !this.showProfileMenu;
  }

  goToProfile(event: Event) {
    event.stopPropagation();
    this.showProfileMenu = false;
    this.router.navigate(['/view-profile']);
  }

  logout(event: Event) {
    event.stopPropagation();
    localStorage.clear();
    this.showProfileMenu = false;
    this.router.navigate(['/']);
  }
}
