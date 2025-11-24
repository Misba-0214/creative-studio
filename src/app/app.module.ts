import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TitlecaseCustomPipe } from './shared/pipes/titlecase-custom.pipe';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { ServicesComponent } from './sections/services/services.component';
import { PortfolioComponent } from './sections/portfolio/portfolio.component';

import { ContactComponent } from './sections/contact/contact.component';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
///import { ScrollShrinkDirective } from './shared/directives/scroll-shrink.directive';
import { SmoothScrollDirective } from './shared/directives/smooth-scroll.directive';
import { FadeInDirective } from './shared/directives/fade-in.directive';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { ModalModule } from 'ngx-bootstrap/modal';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { AlertModule } from 'ngx-bootstrap/alert';
import { TeamComponent } from './sections/team/team.component';

import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { FormsModule } from '@angular/forms';  // <<-- add this
@NgModule({
  declarations: [
    AppComponent,
    TitlecaseCustomPipe,
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    ServicesComponent,
    PortfolioComponent,
    ContactComponent,
    SmoothScrollDirective,
    FadeInDirective,
    TeamComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
    BrowserAnimationsModule,
    BsDropdownModule.forRoot(),
    CarouselModule.forRoot(),
    CommonModule,
     CollapseModule.forRoot(),
     ModalModule.forRoot(),
     AlertModule.forRoot(),
     AccordionModule.forRoot(),
     CommonModule,
    CarouselModule.forRoot(),
    AccordionModule.forRoot(),
    TooltipModule.forRoot(),
    AlertModule.forRoot(),
    FormsModule,
    BsDatepickerModule.forRoot(),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
