import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FooterComponent } from "./templates/footer/footer.component";
import { HeaderComponent } from "./templates/header/header.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [BrowserModule, RouterModule, FooterComponent, HeaderComponent]
})
export class AppComponent {
  title = 'sa_portal_rh';
}
