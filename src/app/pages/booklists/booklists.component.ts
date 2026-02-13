import { Component, OnInit } from '@angular/core';
import { ManagebookService } from '../../services/managebook.service';

@Component({
  selector: 'app-booklists',
  templateUrl: './booklists.component.html',
  styleUrls: ['./booklists.component.css']
})
export class BooklistsComponent implements OnInit {
  books: any[] = [];
  showEdit: boolean = false;

  bookID: number = 0;
  title: string = '';
  author: string = '';
  publisher: string = '';
  publishedDate: string = '';
  language: string = '';
  categoryId: number | null = null;
  status: string = '';
  data: any;

  constructor(private bookService: ManagebookService) {}

  ngOnInit(): void {
    this.getBooks();
  }

  getBooks(): void {
    this.bookService.getBooks().subscribe(
      (response: any) => {
        this.books = response;
      },
      (error) => {
        console.error('Error fetching books:', error);
      }
    );
  }

  openEditDialog(bookToUpdate: any): void {
    this.showEdit = true;
    this.data = bookToUpdate;

    this.bookID = bookToUpdate.bookID;
    this.title = bookToUpdate.title;
    this.author = bookToUpdate.author;
    this.publisher = bookToUpdate.publisher;
    this.publishedDate = bookToUpdate.publishedDate?.split('T')[0]; // remove time if any
    this.language = bookToUpdate.language;
    this.categoryId = bookToUpdate.categoryID;
    this.status = bookToUpdate.status;
  }

deleteBook(bookID: number): void {
  const confirmDelete = confirm('Are you sure you want to delete this book?');
  if (confirmDelete) {
    this.bookService.deleteBook(bookID).subscribe(
      () => {
        alert('Book deleted successfully.');
        this.getBooks(); // Refresh list
      },
      (error) => {
        console.error('Error deleting book:', error);
      }
    );
  }
}

  Update(): void {
    if (!this.categoryId) {
      alert("Please choose a category!");
      return;
    }
    if (!this.status) {
      alert("Please choose a status!");
      return;
    }

    const updateData = {
      BookID: this.bookID,
      Title: this.title,
      Author: this.author,
      Publisher: this.publisher,
      PublishedDate: this.publishedDate,
      Language: this.language,
      BookDescription: this.data.bookDescription || '',
      CategoryID: this.categoryId,
      Status: this.status
    };

    this.bookService.updateBook(updateData).subscribe(
      (response: any) => {
        alert('Book updated successfully!');
        this.getBooks();
        this.close();
      },
      (error: any) => {
        console.error('Error updating book:', error);
      }
    );
  }

  close(): void {
    this.showEdit = false;
  }
}
