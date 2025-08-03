
import { AfterViewInit, ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { Person } from '../../models/person.model';
import { NgPersianDatepickerModule } from 'ng-persian-datepicker';
import { ReactiveFormsModule } from '@angular/forms';
import { Messages } from '../../share/utility/enums';

@Component({
  selector: 'app-person-form',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, NgPersianDatepickerModule,
    ReactiveFormsModule,],
  templateUrl: './person-form.html',
  styleUrl: './person-form.scss'
})
export class PersonForm implements OnInit, AfterViewInit {
  personForm!: FormGroup;
  person: Person;
  message = Messages;

  constructor(
    private cdr: ChangeDetectorRef,
    public dialogRef: MatDialogRef<PersonForm>,
    @Inject(MAT_DIALOG_DATA) public data: { person: Person; isEdit: boolean },
    private fb: FormBuilder
  ) {
    this.person = this.data.isEdit
      ? { ...this.data.person }
      : { firstName: '', lastName: '', age: 18, nationalId: '', birthDate: '', profilePicture: 'pictures/pre.png' };
  }

  ngOnInit() {

    this.personForm = this.fb.group({
      id: [this.person.id || null],
      profilePicture: [this.person.profilePicture || ''],
      firstName: [this.person.firstName, Validators.required],
      lastName: [this.person.lastName, Validators.required],
      age: [this.person.age, [Validators.required, Validators.min(18), Validators.max(100)]],
      nationalId: [this.person.nationalId, [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      birthDate: [this.person.birthDate, Validators.required],
    });
  }
  ngAfterViewInit() {
    this.cdr.detectChanges();
  }
  onCancel(): void {
    this.dialogRef.close();
  }


  onSave(): void {
    if (this.personForm.valid) {
      this.person = { ...this.person, ...this.personForm.value };
      setTimeout(() => {
        this.dialogRef.close(this.person);
      });
    }
  }


  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {

      this.person.profilePicture = URL.createObjectURL(file);
      this.personForm.patchValue({ profilePicture: this.person.profilePicture });

    }
  }
}