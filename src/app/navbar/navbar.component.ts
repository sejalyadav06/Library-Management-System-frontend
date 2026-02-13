import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
isLoggedIn: any;
firstName: any;
lastName: any;
email: any;
roleName: any;
constructor(private router:Router){
  this.isLoggedIn = localStorage.getItem('isLoggedIn')
  if(localStorage.getItem('isLoggedIn') == "true"){
    this.firstName = localStorage.getItem('firstName');
    this.lastName = localStorage.getItem('lastName');
    this.email = localStorage.getItem('email');
    this.roleName = localStorage.getItem('roleName');
  }


}
logout() {
  localStorage.clear();
  localStorage.setItem('isLoggedIn', "false")
  this.router.navigate(['/']).then(() => {
    // Reload the page after navigation
    location.reload();
  });// or localStorage.removeItem('key');
}
}

