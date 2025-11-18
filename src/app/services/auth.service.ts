import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Role = 'alumno' | 'docente' | 'admin' | 'directivo';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  token: string;
}

const STORAGE_KEY = 'auth-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.readPersistedUser());
  currentUser$ = this.currentUserSubject.asObservable();

  private readPersistedUser(): User | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }

  private persist(user: User | null) {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  login(email: string, password: string): boolean {
    if (!email || !password || password.length < 3) return false;
    const normalized = email.trim().toLowerCase();
    const role: Role = normalized.startsWith('admin')
      ? 'admin'
      : normalized.startsWith('docente')
      ? 'docente'
      : normalized.startsWith('directivo')
      ? 'directivo'
      : 'alumno';
    const user: User = {
      id: cryptoRandomId(),
      name: normalized.split('@')[0],
      email: normalized,
      role,
      token: `mock.${btoa(normalized)}.${Date.now()}`,
    };
    this.currentUserSubject.next(user);
    this.persist(user);
    return true;
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.persist(null);
  }

  ensureDemoAutoLogin(role: Role = 'admin') {
    if (!this.isLoggedIn()) {
      const email = `${role}@demo.com`;
      const user: User = {
        id: cryptoRandomId(),
        name: role,
        email,
        role,
        token: `mock.${btoa(email)}.${Date.now()}`,
      };
      this.currentUserSubject.next(user);
      this.persist(user);
    }
  }
}

function cryptoRandomId(): string {
  try {
    const arr = new Uint32Array(4);
    crypto.getRandomValues(arr);
    return Array.from(arr).map((n) => n.toString(16)).join('');
  } catch {
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
  }
}

