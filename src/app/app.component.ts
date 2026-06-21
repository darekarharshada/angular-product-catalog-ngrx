import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { NavbarComponent } from './shared/layout/navbar/navbar.component';
import { selectIsAuthenticated } from './store/auth/auth.selectors';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  template: `
    @if (showNavbar$ | async) {
      <app-navbar></app-navbar>
    }
    <main [class.with-navbar]="showNavbar$ | async">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    main { min-height: calc(100vh - 64px); }
    main:not(.with-navbar) { min-height: 100vh; }
  `],
})
export class AppComponent implements OnInit {
  showNavbar$!: Observable<boolean>;

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.showNavbar$ = this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map((e: any) => !e.urlAfterRedirects.includes('/login'))
    );
  }
}
