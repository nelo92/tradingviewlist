import { inject, Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { collection, collectionData, deleteDoc, doc, Firestore, orderBy, query, setDoc, updateDoc } from '@angular/fire/firestore';
import { HttpClient } from '@angular/common/http';
import { catchError, from, map, Observable, of } from 'rxjs';
import * as CONSTANTS from '../constants';
import { List, Symbol } from '../models/firebase.models';

@Injectable({
  providedIn: 'root',
})
export class ListService {

  private store = inject(Firestore);
  private auth = inject(Auth);
  private http = inject(HttpClient);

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

  getSymbolPrice(fullSymbol: string): Observable<string> {
    console.log('Calling getSymbolPrice for', fullSymbol);
    if (!this.canCallPriceApi(fullSymbol)) {
      console.log('ListService - getSymbolPrice skipped for', fullSymbol);
      return of(CONSTANTS.PRICE_NOT_AVAILABLE);
    }
    const symbol = this.getApiSymbol(fullSymbol);
    console.log('ListService - getSymbolPrice', fullSymbol, symbol);
    return this.http.get<{ symbol: string; price: string }>(`${CONSTANTS.BINANCE_API}${symbol}`).pipe(
      map((response) => this.formatPrice(response.price)),
      catchError((error) => {
        console.error('ListService - getSymbolPrice error', fullSymbol, error);
        return of(CONSTANTS.PRICE_NOT_AVAILABLE);
      })
    );
  }

  private canCallPriceApi(fullSymbol: string): boolean {
    const separator = CONSTANTS.TRADINGVIEW_SYMBOL_LINK_SEP;
    if (!fullSymbol.includes(separator)) {
      return true;
    }
    return fullSymbol.startsWith(`${CONSTANTS.TRADINGVIEW_EXCHANGE_BINANCE}${separator}`);
  }

  // private getYahooSymbolPrice(symbol: string): Observable<string> {
  //   console.log('Calling getYahooSymbolPrice for', symbol);
  //   return this.http.get<any>(`${CONSTANTS.YAHOO_API}${symbol}`).pipe(
  //     map((response) => {
  //       const price = response?.chart?.result?.[0]?.meta?.regularMarketPrice;
  //       if (price == null) {
  //         throw new Error('Yahoo API did not return a price');
  //       }
  //       return this.formatPrice(price.toString());
  //     }),
  //     catchError((error) => {
  //       console.error('ListService - getYahooSymbolPrice error', symbol, error);
  //       return of(CONSTANTS.PRICE_NOT_AVAILABLE);
  //     })
  //   );
  // }

  private formatPrice(price: string): string {
    const parsed = Number(price);
    if (Number.isNaN(parsed)) {
      return price;
    }
    const formatted = parsed.toFixed(2).replace(/\.0+$|(?<=\.[0-9]*?)0+$/g, '');
    return formatted;
  }

  private getApiSymbol(fullSymbol: string): string {
    const parts = fullSymbol.split(CONSTANTS.TRADINGVIEW_SYMBOL_LINK_SEP);
    return parts.length > 1 ? parts[1] : fullSymbol;
  }

}
