import { Component } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';
import { FormsModule } from '@angular/forms';
import {
  ProgressSpinnerMode,
  MatProgressSpinnerModule,
} from '@angular/material/progress-spinner';
import { ThemePalette } from '@angular/material/core';
import { Batch } from 'src/app/core/models';

@Component({
  selector: 'app-batch-list',
  templateUrl: './batch-list.component.html',
  styleUrls: ['./batch-list.component.scss'],
})
export class BatchListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['position', 'name', 'actions'];
  batchesList: MatTableDataSource<Batch>;
  count: number = 1; // Start from 1 or any initial count
  isLoading: boolean = true;

  // Function to increment count
  incrementCount(): void {
    this.count++;
  }

  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.batchesList = new MatTableDataSource<Batch>();
  }

  async ngOnInit() {
    await this.getList();
  }

  async getList() {
    const res = await this._admin.getBatches();
    if (res) {
      const tempBatch: Batch[] = res.map((item) =>
        this._mapping.mapBatch(item),
      );
      this.batchesList.data = tempBatch;
      // this.itemCount=this.batchesList.data.length;
    }
    this.isLoading = false;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.batchesList.filter = filterValue.trim().toLowerCase();
  }

  AddNew() {
    this.router.navigate(['admin/settings/batch/form']);
  }

  async onDelete(element: Batch) {
    console.log(element);
    // Implement delete logic using element.id or other identifying property
    const res = await this._admin.deleteBatch(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: Batch) {
    // Implement edit logic using element.id or other identifying property
    this.router.navigate(['admin/settings/batch/form'], {
      queryParams: { id: element.id },
    });
  }
}
