import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { Navbar } from './navbar/navbar';   // ✅ import your component

import { PortfolioWebsiteRoutingModule } from './portfolio-website-routing-module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PortfolioWebsiteRoutingModule
  ],

})
export class PortfolioWebsiteModule { }
