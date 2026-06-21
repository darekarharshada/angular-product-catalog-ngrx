import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from '../models/product.model';

const MOCK_USERS = [
  { id: 1, email: 'admin@example.com', password: 'admin123', name: 'Admin User', role: 'admin' },
  { id: 2, email: 'user@example.com', password: 'user123', name: 'Regular User', role: 'user' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(email: string, password: string): Observable<User> {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!found) return throwError(() => new Error('Invalid email or password'));
    const { password: _, ...user } = found;
    return of(user).pipe(delay(600));
  }
}
