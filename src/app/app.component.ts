import { Component, inject } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { AuthService } from './auth/auth.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent {
  appName = 'Tradingview List';
  version: string = environment.version;

  private authService = inject(AuthService);

  currentUser$ = this.authService.user$;

  onLogout(): void {
    this.authService.logout().subscribe();
  }
}
