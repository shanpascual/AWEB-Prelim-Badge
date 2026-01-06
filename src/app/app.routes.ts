import { Routes } from '@angular/router';
import { MainPageComponent } from './main-page/main-page.component';
import { PartnerPageComponent } from './partner-page/partner-page.component';
import { AboutPageComponent } from './about-page/about-page.component';
import { JoinUsPageComponent } from './join-us-page/join-us-page.component';

export const routes: Routes = [
  { path: '', component: MainPageComponent },
  { path: 'partner', component: PartnerPageComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'join-us', component: JoinUsPageComponent },
  { path: '**', redirectTo: '' }
];
