import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RegistrationService } from '../../services/registrationServices/registration.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  EmailId:any
  Password:any
  errorMessage: string = '';

  constructor(private registrationService: RegistrationService, private router: Router) {}

  onLogin() {
    if (!this.EmailId || !this.Password) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }
    var loginObj:any ={
      email:this.EmailId,
      password:this.Password
      }
    this.registrationService.login(loginObj).subscribe({
      next: (response: any) => {
        if (response?.status === 'success') {
          // Navigate to dashboard or desired page
          localStorage.setItem('isLoggedIn', "true");
          localStorage.setItem('firstName', response.user.firstname);
          localStorage.setItem('lastName', response.user.lastname);
          localStorage.setItem('email', response.user.email);
          localStorage.setItem('roleId', response.user.roleId);
          localStorage.setItem('roleName', response.user.role);

          this.router.navigate(['/dashboard']).then(() => {
      // Reload the page after navigation
      location.reload();
    });
  ;
        } else {
          this.errorMessage = response?.message || 'Login failed. Please check your credentials.';
        }
      },
      error: (error) => {
        console.error('Error during login:', error);
        this.errorMessage = 'An error occurred. Please try again later.';
      }
    });
  }
}
