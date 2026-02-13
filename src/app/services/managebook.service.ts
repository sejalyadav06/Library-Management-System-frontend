import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ManagebookService {
  [x: string]: any;
  post(booksv: ManagebookService) {
    throw new Error('Method not implemented.');
  }

  constructor(private http:HttpClient) { }

    url="http://localhost:44303/";

    postManagebook(data:any){
      return this.http.post(this.url+"api/bookMaster/postManagebook",data);
        }
    getTotalBooks(data:any) {
    return this.http.get(this.url + "api/bookMaster/GetTotalBooks",data);
  }
  getBooks() {
    return this.http.get(this.url + "api/bookMaster/GetBooks");
  }
  updateBook(data: any) {
    return this.http.post(this.url + "api/bookMaster/UpdateBook", data);
  }
getTotalUsers() {
  return this.http.get(this.url + 'api/bookMaster/GetTotalUsers');
}
deleteBook(bookID: number) {
  return this.http.delete(`http://your-api-url/api/bookMaster/DeleteBook/${bookID}`);
}

}
