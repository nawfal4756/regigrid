import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Domain } from 'src/app/core/models';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-domain-list',
  templateUrl: './domain-list.component.html',
  styleUrls: ['./domain-list.component.scss'],
})
export class DomainListComponent {
  displayedColumns: string[] = [
    'position',
    'domainName',
    'shortform',
    'actions',
  ];
  domainList: MatTableDataSource<Domain>;
  count: number = 1; // Start from 1 or any initial count
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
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
    this.domainList = new MatTableDataSource<Domain>();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.domainList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getDomain();
    console.log(res);
    if (res) {
      const tempCity: Domain[] = res.map((item) =>
        this._mapping.mapDomain(item),
      );
      this.domainList.data = tempCity;
    }
    this.isLoading = false;
  }

  AddNew() {
    this.router.navigate(['admin/settings/domain/form']);
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteDomain(element.shortForm);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    console.log(element);
    this.router.navigate(['admin/settings/domain/form'], {
      queryParams: { id: element.shortForm },
    });
  }
}
