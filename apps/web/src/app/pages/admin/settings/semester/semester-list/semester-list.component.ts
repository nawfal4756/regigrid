import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { DomainModel, SemesterModel } from 'types';


@Component({
  selector: 'app-semester-list',
  templateUrl: './semester-list.component.html',
  styleUrls: ['./semester-list.component.scss']
})
export class SemesterListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'Name','Active','actions'];
  semesterList: MatTableDataSource<SemesterModel>;
  count: number = 1; 

  incrementCount(): void {
    this.count++;
  }
  data =[
    {id:1,name:'Summer Semester' , active:true}
  ];
  constructor
  (
    private router: Router,
    private _admin: AdminService,
    private _mapping:AdminMappingService
  )
  {
    this.semesterList= new MatTableDataSource<SemesterModel>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.semesterList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(){
    this.getList();
  }

  async getList(){
    const res = await this._admin.getSemester();
    console.log("This is the semester" , res);
    if (res) {
      const temp: SemesterModel[] = res.map(item => this._mapping.mapSemester(item));
      this.semesterList.data = temp;
      console.log("la  - -  ",this.semesterList.data);
    }
  }

  AddNew(){
    this.router.navigate(['admin/settings/semester/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteSemester(element.id);
    if(res){
      this.getList();
    }
  }

  onEdit(element: any) {
    console.log(element);
    this.router.navigate(['admin/settings/semester/form'], {
      queryParams: { id: element.id}
    });
  }
}
