import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join-us-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './join-us-page.component.html',
  styleUrl: './join-us-page.component.css'
})
export class JoinUsPageComponent {
  firstName: string = 'Shannen';
  lastName: string = 'Pascual';
  email: string = 'shanpascual150@gmail.com';
  institution: string = 'Holy Angel University';
}
