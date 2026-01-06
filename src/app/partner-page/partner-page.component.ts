import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partner-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partner-page.component.html',
  styleUrl: './partner-page.component.css'
})
export class PartnerPageComponent {
  partners = [
    { company: 'Microsoft', trademark: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg', sponsorship: 'Platinum', url: 'https://www.microsoft.com/en-ph' },
    { company: 'Apple, Inc.', trademark: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', sponsorship: 'Gold', url: 'https://www.apple.com/' },
    { company: 'Amazon', trademark: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', sponsorship: 'Silver', url: 'https://www.amazon.com/' },
    { company: 'Google, Inc.', trademark: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', sponsorship: 'Bronze', url: 'https://www.google.com/' }
  ];
}
