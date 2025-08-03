import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-component',
    standalone: true,
  imports: [],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss'
})
export class HomeComponent {

constructor(private router: Router) {}

goToList() {
  this.router.navigate(['/person-list']);
}

}
