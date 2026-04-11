import { inject, Injectable } from '@angular/core';
import { Auth, GoogleAuthProvider, UserCredential, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, signOut, user } from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { from, Observable } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { COLLECTION_LISTS, COLLECTION_USERS, LIST_DEFAULT_NAME } from '../constants';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private auth = inject(Auth);
  private store = inject(Firestore);
  private router = inject(Router);

  user$ = user(this.auth);

  register(email: string, password: string): Observable<any> {
    return from(createUserWithEmailAndPassword(this.auth, email, password)).pipe(
      switchMap((credential: UserCredential) => this.createUserDocument(credential)),
      tap(() => this.router.navigate(['/list']))
    );
  }

  private createUserDocument(credential: UserCredential): Observable<void> {
    const { uid, email } = credential.user;
    const userRef = doc(this.store, `${COLLECTION_USERS}/${uid}`);
    const defaultListRef = doc(this.store, `${COLLECTION_USERS}/${uid}/${COLLECTION_LISTS}/${LIST_DEFAULT_NAME}`);

    return from(
      setDoc(userRef, { uid, email, createdAt: new Date() }).then(() =>
        setDoc(defaultListRef, { name: LIST_DEFAULT_NAME })
      )
    );
  }

  login(email: string, password: string): Observable<any> {
    return from(signInWithEmailAndPassword(this.auth, email, password)).pipe(
      tap(() => this.router.navigate(['/list']))
    );
  }

  loginWithGoogle(): Observable<any> {
    return from(signInWithPopup(this.auth, new GoogleAuthProvider())).pipe(
      tap(() => this.router.navigate(['/list']))
    );
  }

  logout(): Observable<void> {
    return from(signOut(this.auth)).pipe(
      tap(() => this.router.navigate(['/auth/login']))
    );
  }
}
