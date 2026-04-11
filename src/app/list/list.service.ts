import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { collection, collectionData, deleteDoc, doc, Firestore, orderBy, query, setDoc, updateDoc } from '@angular/fire/firestore';
import { from, Observable } from 'rxjs';
import * as CONSTANTS from '../constants';
import { List, Symbol } from '../models/firebase.models';

@Injectable({
  providedIn: 'root',
})
export class ListService {

  private store = inject(Firestore);
  private auth = inject(Auth);

  private get listsPath(): string {
    const uid = this.auth.currentUser?.uid;
    return `${CONSTANTS.COLLECTION_USERS}/${uid}/${CONSTANTS.COLLECTION_LISTS}`;
    // return `${CONSTANTS.COLLECTION_LISTS}`;
  }

  // -- User --

  ensureUserDocument(): Observable<void> {
    const { uid, email } = this.auth.currentUser!;
    const userRef = doc(this.store, `${CONSTANTS.COLLECTION_USERS}/${uid}`);
    return from(setDoc(userRef, { uid, email }, { merge: true }));
  }

  // -- List --

  createList(value: string) {
    console.log('ListService - createList');
    const ref = doc(this.store, `${this.listsPath}/${value}`);
    setDoc(ref, { name: value })
      .then((doc) => console.log('Document written with ID: ', value))
      .catch((error) => console.error('Error adding document: ', error));
  }

  loadList(): Observable<List[]> {
    console.log('ListService - loadList');
    const list$ = collectionData(collection(this.store, this.listsPath), { idField: 'id' }) as Observable<List[]>;
    // create default list is no default list exist
    list$.subscribe((value) => {
      console.log('ListService - loadList - value', value);
      if (value.length === 0) this.createList(CONSTANTS.LIST_DEFAULT_NAME);
    });
    return list$;
  }

  deleteList(list: string) {
    const listDocRef = doc(this.store, `${this.listsPath}/${list}`);
    const symbolsCollectionRef = collection(this.store, `${this.listsPath}/${list}/${CONSTANTS.COLLECTION_SYMBOLS}`);
    collectionData(symbolsCollectionRef, { idField: 'id' }).subscribe((symbols) => {
      symbols.forEach((symbol) => {
        deleteDoc(doc(this.store, `${this.listsPath}/${list}/${CONSTANTS.COLLECTION_SYMBOLS}/${symbol.id}`));
      });
      deleteDoc(listDocRef)
        .then(() => console.log('Document successfully deleted!'))
        .catch((error) => console.error('Error removing document: ', error));
    });
  }

  // -- Symbol --

  loadSymbolOfList(list: string): Observable<Symbol[]> {
    const ref = query(
      collection(this.store, `${this.listsPath}/${list}/${CONSTANTS.COLLECTION_SYMBOLS}`),
      orderBy('order')
    );
    return collectionData(ref, { idField: 'id' }) as Observable<Symbol[]>;
  }

  createSymbolForList(symbol: string, list: string, order: number) {
    const ref = doc(this.store, `${this.listsPath}/${list}/${CONSTANTS.COLLECTION_SYMBOLS}/${symbol}`);
    setDoc(ref, { name: symbol, order: order })
      .then((doc) => console.log('Document written with ID: ', symbol))
      .catch((error) => console.error('Error adding document: ', error));
  }

  updateSymbolOrder(list: string, id: string, order: number) {
    const ref = doc(this.store, `${this.listsPath}/${list}/${CONSTANTS.COLLECTION_SYMBOLS}/${id}`);
    updateDoc(ref, { order })
      .catch((error) => console.error('Error updating order: ', error));
  }

  deleteSymbol(list: string, id: string) {
    const ref = doc(this.store, `${this.listsPath}/${list}/${CONSTANTS.COLLECTION_SYMBOLS}/${id}`);
    deleteDoc(ref)
      .then(() => console.log('Document successfully deleted!'))
      .catch((error) => console.error('Error removing document: ', error));
  }

}
