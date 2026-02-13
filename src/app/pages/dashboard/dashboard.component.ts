import { Component, OnInit } from '@angular/core';

import { ManagebookService } from '../../services/managebook.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  totalBooks = 0;
  totalUsers= 0;
  issuedBooks=0;
  overdueBooks =0;
  constructor(private booksv: ManagebookService) {}

  ngOnInit(): void {
this.updateTotalBooks();
  this.updateTotalUsers();

  }

  updateTotalBooks(): void {
    this.booksv.getTotalBooks(this.ngOnInit).subscribe(
      (response: any) => {
        this.totalBooks = response.totalBooks;
      },
      (error:any) => {
        console.error('Error fetching total books:', error);
      }
    );
  }
updateTotalUsers(): void {
    this.booksv.getTotalUsers().subscribe(
      (response: any) => {
        this.totalUsers = response.totalUsers;
      },
      (error: any) => {
        console.error('Error fetching total users:', error);
      }
    );
  }

}
