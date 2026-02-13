import { Component } from '@angular/core';
import { RegistrationService } from '../services/registrationServices/registration.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {
  firstname:any
  lastname:any
  mobileno:any
  emailid:any
  adharno:any
  address:any
  password:any
  confirmpassword:any
  regData: any
  roleId: any;
  selectedRole: string = '';
  roles : any
  constructor(private regsv:RegistrationService){

  }
  onRoleChange(event: Event): void {
    this.roleId = (event.target as HTMLSelectElement).value;
    if(this.roleId == 1){this.roles = "Admin"}else{this.roles="User"}
  }
  register(){
    if(this.firstname == null){
      alert("please enter your first name!");
    }
    else if(this.lastname == null)
    {
      alert("please enter your last name!");
    }
    else if(this.mobileno == null )
    {
      alert("please enter your mobile no!");
    }
    else if(this.emailid == null)
    {
      alert("please enter your Emailid!");
    }
    else if(this.adharno == null)
    {
      alert("please enter your adharno!");
    }
    else if(this.address == null)
    {
      alert("please enter your address!");
    }
    else if(this.password == null)
    {
      alert("please enter password!");
    }
    else if(this.password != this.confirmpassword){
      alert("Password did not matched!!");
    }else{
      var regData = {
        Firstname : this.firstname,
        Lastname :this.lastname,
        Mobno :this.mobileno,
        Email :this.emailid,
        Adhar :this.adharno,
        Address :this.address,
        Password :this.password,
        Confirmpassword :this.confirmpassword,
        RoleId: this.roleId,
      Role: this.roles
      };
this.regsv.postRegistration(regData).subscribe((response:any)=>{
  this.regData = response;
  if(response == "success"){
alert("registration successfull")
window.location.reload()
  }else if(response =="exist"){
    alert("user already exist")
  }
  else{
    alert("something went wrong")

  }
})
    }
  }
}
