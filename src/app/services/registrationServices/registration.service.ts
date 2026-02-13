import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  constructor(private http:HttpClient) { }

  url="http://localhost:44303/";

  postRegistration(data:any){
return this.http.post(this.url+"api/registration/postRegistrationData",data);
  }
  getUsers(){
    return this.http.get(this.url+"api/registration/getAllUsers")
  }
  deleteUser(id: number) {
    return this.http.delete(`${this.url}api/registration/deleteUser?id=${id}`);
  }
  updateUser(data: any) {
    return this.http.post(this.url + "api/registration/UpdateUser", data);
  }
// The method to send login data
  login(data: any) {
  return this.http.post(this.url + "api/registration/login", data);
}
}

