import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import {MatTableDataSource} from '@angular/material/table';
import {  Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { SlotModel } from 'types';





@Component({
  selector: 'app-slot-list',
  templateUrl: './slot-list.component.html',
  styleUrls: ['./slot-list.component.scss']
})
export class SlotListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'name','startTime','endTime','campus','day','actions'];
  slotList: MatTableDataSource<SlotModel>;
  count: number = 1; // Start from 1 or any initial count

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }
  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService
  ) 
  {
    this.slotList = new MatTableDataSource<SlotModel>();
  }

  data=[
    {id:1,name:'IS-7A' ,startTime:'12:10 PM' , endTime:'01:10 PM' , campus:'Main Campus', day:'Monday' }
  ];


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.slotList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(){
    this.getList();
  }

  async getList(){
    const res = await this._admin.getSlot();
    console.log(res);
    if (res) {
      const tempCampus: SlotModel[] = res.map(item => this._mapping.mapSlot(item));
      this.slotList.data = tempCampus;
    }
  }

  AddNew(){
    this.router.navigate(['admin/settings/slot/form']);
  }

  onDelete(element: any) {
    console.log(element);
  }

  onEdit(element: any) {

  }
}
