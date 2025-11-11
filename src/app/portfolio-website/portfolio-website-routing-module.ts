import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

const routes: Routes = [
  { path: 'navbar', component: Navbar },
  {path:'footer', component: Footer},
  {path:'home', component: Home},
  {path:'about', component: About},
  {path:'contact', component: Contact}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PortfolioWebsiteRoutingModule { }

