import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CustomerManagementComponent } from './admin/customer-management/customer-management.component';
import { CustomerProfileComponent } from './admin/customer-profile/customer-profile.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ForgetPasswordComponent } from './auth/forget-password/forget-password.component';
import { LoginComponent } from './auth/login/login.component';
import { NewPasswordComponent } from './auth/new-password/new-password.component';
import { OtpVerificationComponent } from './auth/otp-verification/otp-verification.component';
import { RegisterComponent } from './auth/register/register.component';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component';
import { BiodataComponent } from './customer/biodata/biodata.component';
import { EditProfileComponent } from './customer/edit-profile/edit-profile.component';
import { InterestComponent } from './customer/interest/interest.component';
import { PartnerProfileComponent } from './customer/partner-profile/partner-profile.component';
import { ProfileComponent } from './customer/profile/profile.component';
import { ProfileViewComponent } from './customer/profile-view/profile-view.component';
import { SearchPartnerComponent } from './customer/search-partner/search-partner.component';
import { HttpClient, HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';

import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    CustomerManagementComponent,
    CustomerProfileComponent,
    DashboardComponent,
    ForgetPasswordComponent,
    LoginComponent,
    NewPasswordComponent,
    OtpVerificationComponent,
    RegisterComponent,
    ResetPasswordComponent,
    BiodataComponent,
    EditProfileComponent,
    InterestComponent,
    PartnerProfileComponent,
    ProfileComponent,
    ProfileViewComponent,
    SearchPartnerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [

      provideHttpClient(
      withInterceptors([jwtInterceptor])
    )

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
