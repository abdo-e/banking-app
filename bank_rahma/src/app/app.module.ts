import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { AccountComponent } from './account/account.component';
import { HomeComponent } from './home/home.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { SlidershowComponent } from './slidershow/slidershow.component';
import { ContainerComponent } from './container/container.component';
import { FormsModule } from '@angular/forms';
import { SignupComponent } from './signup/signup.component';
import { CalculatorComponent } from './calculator/calculator.component';
import { ConverterComponent } from './converter/converter.component';
import { HttpClientModule } from '@angular/common/http';
import { ThreeBackgroundComponent } from './three-background/three-background.component';
import { FeatureCardComponent } from './feature-card/feature-card.component';
import { GlobeComponent } from './globe/globe.component';
import { StatsCounterComponent } from './stats-counter/stats-counter.component';
import { CommonModule } from '@angular/common';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavbarComponent,
    FooterComponent,
    AccountComponent,
    HomeComponent,
    AboutUsComponent,
    ContainerComponent,
    SlidershowComponent,
    SignupComponent,
    CalculatorComponent,
    ConverterComponent,
    ThreeBackgroundComponent,
    FeatureCardComponent,
    GlobeComponent,
    StatsCounterComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    CommonModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
