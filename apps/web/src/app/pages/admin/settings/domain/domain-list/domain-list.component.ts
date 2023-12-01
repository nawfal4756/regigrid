import { Component } from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';


export interface PeriodicElement {
  position:number;
  domainName: string;
  shortform:string;
};

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, domainName: 'Computer Science', shortform: 'CS' },
  { position: 2, domainName: 'Software Engineering', shortform: 'SE' },
  { position: 3, domainName: 'Information Technology', shortform: 'IT' },
  { position: 4, domainName: 'Data Science', shortform: 'DS' },
  { position: 5, domainName: 'Cybersecurity', shortform: 'CY' },
  { position: 6, domainName: 'Artificial Intelligence', shortform: 'AI' },
  { position: 7, domainName: 'Network Security', shortform: 'NS' },
  { position: 8, domainName: 'Web Development', shortform: 'WD' },
  { position: 9, domainName: 'Mobile Application Development', shortform: 'MAD' },
  { position: 10, domainName: 'Cloud Computing', shortform: 'CC' },
];

@Component({
  selector: 'app-domain-list',
  templateUrl: './domain-list.component.html',
  styleUrls: ['./domain-list.component.scss']
})
export class DomainListComponent {
  displayedColumns: string[] = ['position', 'domainName','shortform','actions'];
  dataSource = new MatTableDataSource(ELEMENT_DATA);

  constructor(private router: Router){}

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  AddNew(){
    this.router.navigate(['admin/settings/domain/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
