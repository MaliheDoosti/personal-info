import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private apiUrl = 'https://api/persons';
  private persons: Person[] = [
    { id: 1, profilePicture: 'pictures/1.jpg', firstName: 'علی', lastName: 'محمدی', age: 30, nationalId: '1234567890', birthDate: '1373-05-12' },
    { id: 2, profilePicture: 'pictures/2.png', firstName: 'زهرا', lastName: 'احمدی', age: 25, nationalId: '0987654321', birthDate: '1378-08-20' }
  ];

  constructor(private http: HttpClient) {}

  getPersons(): Observable<Person[]> {
    return of(this.persons);

    // return this.http.get<Person[]>(this.apiUrl);
  }

  addPerson(person: Person): Observable<Person> {
    person.id = this.persons.length + 1;
    this.persons.push(person);
    return of(person);

    // return this.http.post<Person>(this.apiUrl, person);
  }

  updatePerson(updatedPerson: Person): Observable<Person> {
    const index = this.persons.findIndex(p => p.id === updatedPerson.id);
    if (index !== -1) {
      this.persons[index] = updatedPerson;
    }
    return of(updatedPerson);
 
    // return this.http.put<Person>(`${this.apiUrl}/${updatedPerson.id}`, updatedPerson);
  }

  deletePerson(id: number): Observable<void> {
    this.persons = this.persons.filter(p => p.id !== id);
    return of();
  
    // return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  uploadProfilePicture(file: File): Observable<string> {

  const simulatedPath = `personal-info/public/pictures/${Date.now()}-${file.name}`;
  return of(simulatedPath);

    // const formData = new FormData();
    // formData.append('file', file);
    // return this.http.post<string>('apiUrl/upload', formData);
}
}