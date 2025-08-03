import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxDataGridModule, DxToastModule } from 'devextreme-angular';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CustomStore, LoadResult } from 'devextreme/common/data';
import { locale } from 'devextreme/localization';
import { PersonForm } from '../person-form/person-form';
import { PersonService } from '../../services/person.service';
import { MatIconModule } from '@angular/material/icon';
import moment from 'jalali-moment';
export interface Person {
  id?: number;
  profilePicture?: string;
  firstName: string;
  lastName: string;
  age: number;
  nationalId: string;
  birthDate: string;
}

@Component({
  selector: 'app-person-list',
  standalone: true,
  imports: [CommonModule, DxDataGridModule, DxToastModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './person-list.html',
  styleUrls: ['./person-list.scss']
})
export class PersonListComponent implements AfterViewInit {
  dataSource: CustomStore;
  isToastVisible = false;
  toastMessage = '';
  toastType: 'info' | 'warning' | 'error' | 'success' = 'success';

  constructor(private personService: PersonService, private dialog: MatDialog, private cdr: ChangeDetectorRef,) {
    locale('fa');
    this.dataSource = new CustomStore({
      key: 'id',
      load: (loadOptions): Promise<LoadResult<Person>> => {
        return this.personService.getPersons().toPromise().then((data: any) => {
          return {
            data: Array.isArray(data) ? data : [],
            totalCount: data?.length || 0
          };
        }).catch((error: any) => {
          this.showToast('خطا در بارگذاری داده‌ها: ' + error.message, 'error');
          throw error;
        });
      },
      insert: (values: Person) => this.personService.addPerson(values).toPromise()
        .then((result: any) => {
          if (!result) {
            return Promise.reject(new Error('Insert returned undefined'));
          }
          return result;
        })
        .catch((error: any) => {
          this.showToast('خطا در افزودن رکورد: ' + error.message, 'error');
          throw error;
        }),
      update: (key: number, values: Partial<Person>) => {
        const updatedPerson: Person = {
          id: key,
          profilePicture: values.profilePicture || 'pictures/1.jpg',
          firstName: values.firstName || '',
          lastName: values.lastName || '',
          age: values.age || 18,
          nationalId: values.nationalId || '',
          birthDate: values.birthDate || '1300-01-01'
        };
        return this.personService.updatePerson(updatedPerson).toPromise().catch((error: Error) => {
          this.showToast('خطا در ویرایش رکورد: ' + error.message, 'error');
          throw error;
        });
      },
      remove: (key: number) => this.personService.deletePerson(key).toPromise()
        .catch((error: any) => {
          this.showToast('خطا در حذف رکورد: ' + error.message, 'error');
          throw error;
        }),
    });
  }

  ngAfterViewInit() {
    this.cdr.detectChanges();
  }
  openPersonForm(person?: Person, isEdit: boolean = false) {
    const dialogRef = this.dialog.open(PersonForm, {
      width: '400px',
      data: { person: person || {}, isEdit }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (isEdit) {
          this.dataSource.update(result.id, result).then(() => {
            this.onRowUpdated();
            this.cdr.detectChanges();
          });
        } else {
          this.dataSource.insert(result).then(() => {
            this.onRowInserted();
            this.cdr.detectChanges(); 
          });
        }
      }
    });

  }


  onRowClick(event: any): void {
    const data = event?.row?.data;
    if (data) {
      this.openPersonForm(data, true);
    }
  }

  onRowRemoving(e: any) {
    if (!confirm('آیا مطمئن هستید که می‌خواهید این رکورد را حذف کنید؟')) {
      e.cancel = true;
    }
  }

  onRowInserted() {
    this.showToast('رکورد با موفقیت اضافه شد', 'success');
  }

  onRowUpdated() {
    this.showToast('رکورد با موفقیت ویرایش شد', 'success');
  }

  onRowRemoved() {
    this.showToast('رکورد با موفقیت حذف شد', 'success');
  }

  showToast(message: string, type: 'info' | 'warning' | 'error' | 'success') {
    this.toastMessage = message;
    this.toastType = type;
    this.isToastVisible = true;
    setTimeout(() => this.isToastVisible = false, 3000);
  }
}