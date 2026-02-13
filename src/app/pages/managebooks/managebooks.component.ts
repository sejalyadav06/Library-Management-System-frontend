import { Component } from '@angular/core';
import { ManagebookService } from '../../services/managebook.service';
import { DashboardComponent } from '../dashboard/dashboard.component';

@Component({
  selector: 'app-managebooks',
  templateUrl: './managebooks.component.html',
  styleUrl: './managebooks.component.css'
})
export class ManagebooksComponent {

  Title: any
  Author: any
  Publisher: any
  AddedDate:any
  Language:any
  BookDescription:any
  Category:any
  CategoryId:any
  selectedRole: string = '';
  Status: any
  constructor(private booksv: ManagebookService) {}

  onRoleChange(event: Event): void {
    this.CategoryId = (event.target as HTMLSelectElement).value;


    const categoryMap: { [key: string]: string } = {
      '1': 'Mathematics',
      '2': 'Physics',
      '3': 'Chemistry',
      '4': 'Programming',
    };
    this.Category = categoryMap[this.CategoryId] || 'Unknown Category';
  }

saveBook(){
  if(this.Title == null || this.Title == undefined){
    alert("please enter title!");
  }
  else if(this.Author == null )
  {
    alert("please enter authorname!");
  }
  else if(this.Publisher == null )
  {
    alert("please enter publisher!");
  }
  else if(this.AddedDate == null)
  {
    alert("please enter addedDate !");
  }
  else if(this.Language == null)
  {
    alert("please enter language!");
  }
  else if(this.BookDescription == null)
  {
    alert("please enter bookDescription !");
  }
  else if(this.Category== null)
  {
    alert("please enter category !");
  }


      else if(this.Status== null)
        {
          alert("please enter ");
        }

  else{
    var savedata= {
      Title: this.Title,
      Author :this.Author,
      Publisher:this.Publisher,
      AddedDate :this.AddedDate,
      Language:this.Language,
      BookDescription :this.BookDescription ,
      Category:this.Category,
      CategoryId:this.CategoryId,

      Status: this.Status
    };

this.booksv.postManagebook(savedata).subscribe((response:any)=>{

  console.log('Book saved successfully:', response);
  alert('Book saved successfully!');
  this.clearForm();
  const dashboardComponent = new DashboardComponent(this.booksv);
  dashboardComponent.updateTotalBooks();
},
(error) => {
  console.error('Error saving book:', error);
  alert('An error occurred while saving the book.');
}
);
}
}


clearForm() {
  this.Title = '';
  this.Author = '';
  this.Publisher = '';
  this.AddedDate = '';
  this.Language = '';
  this.BookDescription = '';
  this.Category = '';

  this.Status = '';
}
}

