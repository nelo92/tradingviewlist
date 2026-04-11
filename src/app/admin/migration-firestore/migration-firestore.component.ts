import { Component, inject, OnInit } from '@angular/core';
import { collection, deleteDoc, doc, getDocs, limit, query, setDoc, where, Firestore } from '@angular/fire/firestore';
import * as CONSTANTS from '../../constants';
import { ADMIN_EMAIL } from '../admin.guard';

@Component({
  selector: 'app-migration-firestore',
  templateUrl: './migration-firestore.component.html',
  styleUrls: ['./migration-firestore.component.css'],
  standalone: false,
})
export class MigrationFirestoreComponent implements OnInit {
  private readonly store = inject(Firestore);

  hasListsCollection: boolean | null = null;
  migrating = false;
  migrationSuccess = false;
  migrationError: string | null = null;

  async ngOnInit(): Promise<void> {
    try {
      const snapshot = await getDocs(query(collection(this.store, CONSTANTS.COLLECTION_LISTS), limit(1)));
      this.hasListsCollection = !snapshot.empty;
    } catch (error) {
      console.error('MigrationFirestoreComponent - error checking lists collection', error);
      this.hasListsCollection = false;
    }
  }

  async onMigrate(): Promise<void> {
    this.migrating = true;
    this.migrationSuccess = false;
    this.migrationError = null;

    try {
      // 1. Load all root lists
      const listsSnapshot = await getDocs(collection(this.store, CONSTANTS.COLLECTION_LISTS));

      // 2. Load only the admin user
      const usersSnapshot = await getDocs(
        query(collection(this.store, CONSTANTS.COLLECTION_USERS), where('email', '==', ADMIN_EMAIL))
      );

      // 3. For each user, delete existing lists subcollection before copying
      for (const userDoc of usersSnapshot.docs) {
        const existingListsSnapshot = await getDocs(
          collection(this.store, `${CONSTANTS.COLLECTION_USERS}/${userDoc.id}/${CONSTANTS.COLLECTION_LISTS}`)
        );
        for (const existingListDoc of existingListsSnapshot.docs) {
          const existingSymbolsSnapshot = await getDocs(
            collection(this.store, `${CONSTANTS.COLLECTION_USERS}/${userDoc.id}/${CONSTANTS.COLLECTION_LISTS}/${existingListDoc.id}/${CONSTANTS.COLLECTION_SYMBOLS}`)
          );
          for (const existingSymbolDoc of existingSymbolsSnapshot.docs) {
            await deleteDoc(existingSymbolDoc.ref);
          }
          await deleteDoc(existingListDoc.ref);
        }
      }

      // 4. For each user, copy every list and its symbols
      for (const userDoc of usersSnapshot.docs) {
        for (const listDoc of listsSnapshot.docs) {

          // Copy list document under users/{uid}/lists/{listId}
          const userListRef = doc(
            this.store,
            `${CONSTANTS.COLLECTION_USERS}/${userDoc.id}/${CONSTANTS.COLLECTION_LISTS}/${listDoc.id}`
          );
          await setDoc(userListRef, listDoc.data());

          // Load symbols of this list
          const symbolsSnapshot = await getDocs(
            collection(this.store, `${CONSTANTS.COLLECTION_LISTS}/${listDoc.id}/${CONSTANTS.COLLECTION_SYMBOLS}`)
          );

          // Copy each symbol under the user's list
          for (const symbolDoc of symbolsSnapshot.docs) {
            const userSymbolRef = doc(
              this.store,
              `${CONSTANTS.COLLECTION_USERS}/${userDoc.id}/${CONSTANTS.COLLECTION_LISTS}/${listDoc.id}/${CONSTANTS.COLLECTION_SYMBOLS}/${symbolDoc.id}`
            );
            await setDoc(userSymbolRef, symbolDoc.data());
          }
        }
      }

      // 5. Delete root lists collection (uncomment to activate)
      // for (const listDoc of listsSnapshot.docs) {
      //   const symbolsSnapshot = await getDocs(
      //     collection(this.store, `${CONSTANTS.COLLECTION_LISTS}/${listDoc.id}/${CONSTANTS.COLLECTION_SYMBOLS}`)
      //   );
      //   for (const symbolDoc of symbolsSnapshot.docs) {
      //     await deleteDoc(doc(this.store, `${CONSTANTS.COLLECTION_LISTS}/${listDoc.id}/${CONSTANTS.COLLECTION_SYMBOLS}/${symbolDoc.id}`));
      //   }
      //   await deleteDoc(doc(this.store, `${CONSTANTS.COLLECTION_LISTS}/${listDoc.id}`));
      // }

      this.migrationSuccess = true;
      this.hasListsCollection = false;
    } catch (error: any) {
      console.error('MigrationFirestoreComponent - migration error', error);
      this.migrationError = error?.message ?? 'Unknown error';
    } finally {
      this.migrating = false;
    }
  }
}
