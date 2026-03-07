import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ListService } from '../list.service';
import { DialogCreateListData } from '../view-list/view-list.component';

@Component({
  selector: 'app-dialog-create-list',
  templateUrl: './dialog-create-list.component.html',
  standalone: false
})
export class DialogCreateListComponent implements OnInit {
  formCreate!: FormGroup;
  valueFormControl = new FormControl();

  private formBuilder = inject(FormBuilder);
  private listService = inject(ListService);
  public dialogRef = inject(MatDialogRef<DialogCreateListComponent>);
  public data = inject(MAT_DIALOG_DATA) as DialogCreateListData;

  ngOnInit(): void {
    this.formCreate = this.formBuilder.group({
      name: [null, Validators.required],
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onCreate() {
    console.log('onCreate');
    if (this.formCreate.valid) {
      this.data.element = this.formCreate.value.name;
      this.listService.createList(this.data.element);
      this.dialogRef.close(this.data.element);
    }
  }
  
}
