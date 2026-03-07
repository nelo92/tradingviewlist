import { Component } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent {
  appName = 'Tradingview List';
  version: string = environment.version;
}
