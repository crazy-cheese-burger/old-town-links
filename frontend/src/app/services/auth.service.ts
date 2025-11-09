import { Injectable, inject } from '@angular/core';
import {
  Auth,
  signInAnonymously,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  user,
  User
} from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth: Auth = inject(Auth);
  user$: Observable<User | null> = user(this.auth);

  constructor() {
    // Automatically sign in anonymously if no user
    this.ensureAnonymousUser();
  }

  private async ensureAnonymousUser() {
    // Wait a bit for auth to initialize
    setTimeout(async () => {
      if (!this.auth.currentUser) {
        try {
          await signInAnonymously(this.auth);
          console.log('Signed in anonymously');
        } catch (error) {
          console.error('Anonymous sign-in error:', error);
        }
      }
    }, 500);
  }

  async signInAnonymous() {
    try {
      const credential = await signInAnonymously(this.auth);
      return credential.user;
    } catch (error) {
      console.error('Anonymous sign-in error:', error);
      throw error;
    }
  }

  async login(email: string, password: string) {
    try {
      const credential = await signInWithEmailAndPassword(this.auth, email, password);
      return credential.user;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async signup(email: string, password: string) {
    try {
      const credential = await createUserWithEmailAndPassword(this.auth, email, password);
      return credential.user;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  }

  async logout() {
    try {
      await signOut(this.auth);
      // Sign back in anonymously after logout
      await this.signInAnonymous();
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  async getIdToken(): Promise<string | null> {
    const currentUser = this.auth.currentUser;
    if (currentUser) {
      return await currentUser.getIdToken();
    }
    return null;
  }

  getCurrentUser(): User | null {
    return this.auth.currentUser;
  }

  isAnonymous(): boolean {
    return this.auth.currentUser?.isAnonymous ?? false;
  }
}
