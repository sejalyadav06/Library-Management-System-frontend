import { Component, OnInit } from '@angular/core';
import { RegistrationService } from '../services/registrationServices/registration.service';
import { MatDialog } from '@angular/material/dialog';

import { EditDialogComponent } from '../edit-dialog/edit-dialog.component';



@Component({
  selector: 'app-register-users',
  templateUrl: './register-users.component.html',
  styleUrls: ['./register-users.component.css']
})
export class RegisterUsersComponent implements OnInit {
[x: string]: any;
  usersList: any=[];
  searchQuery: string = '';
p:number=1;
  selectedUser: any;
  userDataService: any;
  constructor(private userSv: RegistrationService,private dialog: MatDialog) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers() {
    this.userSv.getUsers().subscribe((response: any) => {
      this.usersList = response;

    });
  }
  openEditDialog(user: any): void {
    const dialogRef = this.dialog.open(EditDialogComponent, {
      width: '500px',
      data: { ...user },
    });

    dialogRef.afterClosed().subscribe((updatedUser: any) => {
      if (updatedUser) {
        console.log('Updated User:', updatedUser);
        this.updateUser(updatedUser);
      }
    });
  }
  updateUser(updatedUser: any): void {
    this.userSv.updateUser(updatedUser).subscribe(
      (response: any) => {
        if (response === 'success') {
          alert('User updated successfully');
          this.getAllUsers();
        } else {
          alert('Error updating user');
        }
      },
      (error: any) => {
        console.error('Error updating user:', error);
      }
    );
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userSv.deleteUser(id).subscribe(
        (response) => {
          console.log('User deleted:', response);
          this.getAllUsers();
        },
        (error) => {
          console.error('Error deleting user:', error);
        }
      );
}}}
