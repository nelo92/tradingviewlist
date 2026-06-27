import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import * as CONSTANTS from '../../constants';
import { List, Symbol } from '../../models/firebase.models';
import { DialogCreateListComponent } from '../dialog-create-list/dialog-create-list.component';
import { ListService } from '../list.service';

export interface DialogCreateListData {
  element: string;
}

@Component({
    selector: 'app-view-list',
    templateUrl: './view-list.component.html',
    styleUrls: ['./view-list.component.css'],
    standalone: false
})
export class ViewListComponent implements OnInit, AfterViewInit {

  private formBuilder = inject(FormBuilder);
  private dialog = inject(MatDialog);
  private listService = inject(ListService);

  selectFormControl = new FormControl(null, Validators.required);
  formSymbol!: FormGroup;

  dataSource = new MatTableDataSource<Symbol>();

  displayedColumns: string[] = ['drag', 'symbol', 'price', 'actions'];

  @ViewChild('table') table: MatTable<Symbol> | undefined;

  @ViewChild('paginator') set paginator(p: MatPaginator) {
    this.dataSource.paginator = p;
  }

  lists: List[] = [];
  selectedList: string = CONSTANTS.LIST_DEFAULT_NAME;
  disabledDeleteList: boolean = true;
  priceNotAvailable = CONSTANTS.PRICE_NOT_AVAILABLE;

  ngOnInit(): void {
    this.formSymbol = this.formBuilder.group({
      source: [CONSTANTS.TRADINGVIEW_EXCHANGE_BINANCE],
      symbol: [null, Validators.required],
    });

    console.log('init...');
    this.listService.loadList().subscribe((value) => {
      console.log('list resultat: ', value);
      this.lists = value;
      this.listService
        .loadSymbolOfList(this.selectedList)
        .subscribe((value) => {
          console.log('list symbol: ', value);
          this.dataSource.data = value;
          this.loadSymbolPrices(value);
        });
    });
    console.log('init.');
  }

  ngAfterViewInit() {
  }

  onChangeList() {
    console.log('onChangeList...');
    this.listService.loadSymbolOfList(this.selectedList).subscribe((value) => {
      console.log('list symbol: ', value);
      this.dataSource.data = value;
      this.loadSymbolPrices(value);
    });
    this.setDisabledDeleteList();
  }

  private loadSymbolPrices(symbols: Symbol[]) {
    symbols.forEach((symbol) => {
      this.listService.getSymbolPrice(symbol.name).subscribe((price) => {
        symbol.price = price;
        this.table?.renderRows();
      });
    });
  }

  setDisabledDeleteList() {
     this.disabledDeleteList = this.selectedList == CONSTANTS.LIST_DEFAULT_NAME;
  }

  onDeleteList() {
    console.log('onDeleteList...');
    this.listService.deleteList(this.selectedList);
    this.selectedList = CONSTANTS.LIST_DEFAULT_NAME;
    this.onChangeList();
    console.log('onDeleteList.');
  }

  onCreateSymbol() {
    console.log('onCreateSymbol...');
    if (this.formSymbol.valid) {
      const { source, symbol } = this.formSymbol.value;
      const list = this.selectFormControl.value!;
      const order = this.dataSource.data.length;
      const fullSymbol = this.generateFullSymbol(source, symbol);
      console.log('fullSymbol', fullSymbol);
      this.listService.createSymbolForList(fullSymbol, list, order);
      this.formSymbol.reset({ source: CONSTANTS.TRADINGVIEW_EXCHANGE_BINANCE, symbol: null });
    }
  }

  onDeleteSymbol(elt: Symbol) {
    console.log('onDeleteSymbol...');
    console.log('elt', elt);
    this.listService.deleteSymbol(this.selectedList, elt.id);
    console.log('onDeleteSymbol.');
  }

  onDragStarted() {
    document.body.classList.add('grabbing');
  }

  onDragEnded() {
    document.body.classList.remove('grabbing');
  }

  onDropTable(event: CdkDragDrop<MatTableDataSource<Symbol>>) {
    console.log('onDropTable...');
    moveItemInArray(this.dataSource.data, event.previousIndex, event.currentIndex);
    this.table?.renderRows();
    this.dataSource.data.forEach((symbol, index) => {
      this.listService.updateSymbolOrder(this.selectedList, symbol.id, index);
    });
    console.log('onDropTable.');
  }

  onSourceFocus() {
    const sourceControl = this.formSymbol.get('source');
    if (sourceControl?.value === CONSTANTS.TRADINGVIEW_EXCHANGE_BINANCE) {
      sourceControl.setValue('');
    }
  }

  onClickSymbol(elt: Symbol) {
    console.log('onClickSymbol...');
    console.log('elt', elt);
    window.open(this.generateLink(elt.name), '_blank');
    console.log('onClickSymbol.');
  }

  onOpenDialogCreateList(): void {
    console.log('onOpenDialogCreateList...');
    const dialogRef = this.dialog.open(DialogCreateListComponent, {
      data: { element: '' },
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
      console.log('result: ', result);
      this.selectedList = result ?? CONSTANTS.LIST_DEFAULT_NAME;
      this.onChangeList();
      this.setDisabledDeleteList();
    });
    console.log('onOpenDialogCreateList.');
  }

  generateLink(fullSymbol: string): string {
    return CONSTANTS.TRADINGVIEW_SYMBOL_LINK + fullSymbol;
  }

  generateFullSymbol(source: string, symbol: string, ): string {
    if (source && String(source).trim() !== '') {
      return source + CONSTANTS.TRADINGVIEW_SYMBOL_LINK_SEP + symbol;
    }
    return symbol;
  }

  getSymbolOfFullSymbol(fullSymbol: string): string {
    const parts = fullSymbol.split(CONSTANTS.TRADINGVIEW_SYMBOL_LINK_SEP);
    return parts[1] ;
  }

}
