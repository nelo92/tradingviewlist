import { Component, inject, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { AuthService } from './auth/auth.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent implements OnInit {
  appName = 'Tradingview List';
  version: string = environment.version;
  isDarkTheme = false;

  private authService = inject(AuthService);

  currentUser$ = this.authService.user$;

  ngOnInit(): void {
    const storedTheme = localStorage.getItem('theme');
    this.isDarkTheme = storedTheme === 'dark';
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isDarkTheme = !this.isDarkTheme;
    localStorage.setItem('theme', this.isDarkTheme ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.body.classList.toggle('dark-theme', this.isDarkTheme);
  }

  onLogout(): void {
    this.authService.logout().subscribe();
  }
}
