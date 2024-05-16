import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Section } from 'src/app/core/models/Section.model';
import { AdminService } from 'src/app/core/services/api/admin.service';
import { AdminMappingService } from 'src/app/core/services/mappingService/admin-mapping.service';

@Component({
  selector: 'app-section-list',
  templateUrl: './section-list.component.html',
  styleUrls: ['./section-list.component.scss']
})
export class SectionListComponent {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;
  displayedColumns: string[] = ['name', 'teacherName', 'courseId', 'domainId','availableSeats', 'strength', 'actions'];
  sectionList: MatTableDataSource<Section>;
  isLoading: boolean = true;
  constructor(
    private router: Router,
    private _admin: AdminService,
    private _mapping: AdminMappingService,
  ) {
    this.sectionList = new MatTableDataSource<Section>();
  }

  AddNew() {
    this.router.navigate(['admin/section/form']);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.sectionList.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit() {
    this.getList();
  }

  async getList() {
    const res = await this._admin.getSection();
    console.log(res);
    if (res) {
      const tempSection: Section[] = res.map((item) =>
        this._mapping.mapSection(item),
      );
      this.sectionList.data = tempSection;
      console.log("mapped section list", this.sectionList.data);
    }
    console.log(this.sectionList);
    this.isLoading = false;
  }

  async onDelete(element: any) {
    console.log(element);
    const res = await this._admin.deleteSection(element.id);
    if (res) {
      this.getList();
    }
  }

  onEdit(element: any) {
    this.router.navigate(['admin/section/form'], {
      queryParams: { id: element.id },
    });
  }
}
