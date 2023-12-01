import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private _http: HttpClient) { }

  async getBatches(): Promise<any> {
    return this._http.get("/api/settings/batch").pipe().toPromise();
  }

  async addBatches(name: string): Promise <any>{
    // console.log('THis is teh batch name' ,name );
    let body ={
      name: name ? name : null 
    }
    return this._http.post("/api/settings/batch", body).pipe().toPromise();
  }

  async deleteBatch (id: number): Promise <any>{
    return this._http.delete(`/api/settings/batch/${id}`).pipe().toPromise();
  }
}
