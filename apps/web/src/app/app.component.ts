import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'web';
  res: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get("/api").subscribe((res) => {
      console.log(res);
      this.res = res;
    });
  }
}
