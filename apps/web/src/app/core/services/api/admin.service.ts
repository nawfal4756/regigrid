import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private _http: HttpClient) { }

  // batches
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

  async updateBatch(id: number ,name:string): Promise <any>{
    
    let body ={
      name: name ? name : null 
    }

    return this._http.put(`/api/settings/batch/${id}`, body).pipe().toPromise();
  }



  // campus
  async getCampus(): Promise<any> {
    return this._http.get("/api/settings/campus").pipe().toPromise();
  }

  async addCampus(name: string , cityId: number): Promise <any>{
    // console.log('THis is teh batch name' ,name );
    let body ={
      name: name ? name : null ,
      cityId: cityId ? cityId : null ,
    }
    return this._http.post("/api/settings/campus", body).pipe().toPromise();
  }

  async deleteCampus (id: number): Promise <any>{
    return this._http.delete(`/api/settings/campus/${id}`).pipe().toPromise();
  }

  async updateCampus(id: number ,name:string): Promise <any>{
    
    let body ={
      name: name ? name : null 
    }

    return this._http.put(`/api/settings/campus/${id}`, body).pipe().toPromise();
  }


  // city
  async getCity(): Promise<any> {
    return this._http.get("/api/settings/city").pipe().toPromise(); 
  }

  async addCity(name: string): Promise <any>{
    // console.log('THis is teh batch name' ,name );
    let body ={
      name: name ? name : null 
    }
    return this._http.post("/api/settings/city", body).pipe().toPromise();
  }

  async deleteCity (id: number): Promise <any>{
    return this._http.delete(`/api/settings/city/${id}`).pipe().toPromise();
  }

  async updateCity(id: number ,name:string): Promise <any>{
    
    let body ={
      name: name ? name : null 
    }

    return this._http.put(`/api/settings/city/${id}`, body).pipe().toPromise();                                                                          
  }



  // courses -getCourses
  async getCourses(): Promise<any> {
    return this._http.get("/api/settings/course").pipe().toPromise(); 
  }

  async addCourse(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>
  {
    let body ={
      name: name ? name : null,
      code: code ? code : null , 
      description: description ? description : null , 
      creditHours: creditHours? creditHours: null ,
      courseType: courseType ? courseType : null  
    }
    return this._http.post("/api/settings/course", body).pipe().toPromise();
  }

  async deleteCourse (code: number): Promise <any>{
    return this._http.delete(`/api/settings/course/${code}`).pipe().toPromise();
  }

  async updateCourse(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>{
    
    let body ={
      name: name ? name : null,
      code: code ? code : null , 
      description: description ? description : null , 
      creditHours: creditHours? creditHours : null ,
      courseType: courseType ? courseType : null  
    }

    return this._http.put(`/api/settings/course/${code}`, body).pipe().toPromise();                                                                          
  }


  // student 
  async getStudents(): Promise<any> {
    return this._http.get("/api/student").pipe().toPromise(); 
  }

  async addStudent(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>
  {
    let body ={
      name: name ? name : null,
      code: code ? code : null , 
      description: description ? description : null , 
      creditHours: creditHours? creditHours: null ,
      courseType: courseType ? courseType : null  
    }
    return this._http.post("/api/settings/course", body).pipe().toPromise();
  }

  async deleteStudent (code: number): Promise <any>{
    return this._http.delete(`/api/settings/course/${code}`).pipe().toPromise();
  }

  async updateStudent(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>{
    
    let body ={
      name: name ? name : null,
      code: code ? code : null , 
      description: description ? description : null , 
      creditHours: creditHours? creditHours : null ,
      courseType: courseType ? courseType : null  
    }

    return this._http.put(`/api/settings/course/${code}`, body).pipe().toPromise();                                                                          
  }  



  // roles - getRoles
  async getRoles(): Promise<any> {
    return this._http.get("/api/settings/roles").pipe().toPromise(); 
  }

  async addRole(
      name:string , 
      adminRights:boolean , 
      attendanceEditRights:boolean ,
      courseRegistrationRights:boolean , 
      timetableRights:boolean,
      studentRecordEditRights:boolean,  
      timetableRecordsRights:boolean,
      logViewRights:boolean,
      teacherRecordEditRights:boolean
    ): Promise <any>
  {
    let body ={
      name : name ? name : null ,
      adminRights : adminRights ? adminRights : false ,
      attendanceEditRights : attendanceEditRights ? attendanceEditRights : false ,
      courseRegistrationRights : courseRegistrationRights ? courseRegistrationRights : false,
      timetableRights : timetableRights ? timetableRights : false,
      timetableRecordsRights : timetableRecordsRights ? timetableRecordsRights : false,
      logViewRights : logViewRights ? logViewRights :false,
      studentRecordEditRights: studentRecordEditRights ? studentRecordEditRights : false,
      teacherRecordEditRights: teacherRecordEditRights ? teacherRecordEditRights : false,
     
    }
    return this._http.post("/api/settings/roles", body).pipe().toPromise();
  }

  async deleteRole (id: number): Promise <any>{
    return this._http.delete(`/api/settings/roles/${id}`).pipe().toPromise();
  }

  async updateRole(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>{
    
    let body ={
      name: name ? name : null,
      code: code ? code : null , 
      description: description ? description : null , 
      creditHours: creditHours? creditHours : null ,
      courseType: courseType ? courseType : null  
    }

    return this._http.put(`/api/settings/roles/${code}`, body).pipe().toPromise();                                                                          
  }
  



  // days - getDay
  async getdays(): Promise<any> {
    return this._http.get("/api/settings/day").pipe().toPromise(); 
  }

  async addDay(name:string, campusId: number): Promise <any>
  {
    let body ={
      name: name ? name : null,
      campusId : campusId ? campusId : null 
    }
    return this._http.post("/api/settings/day", body).pipe().toPromise();
  }

  async deleteDay (id: number): Promise <any>{
    return this._http.delete(`/api/settings/day/${id}`).pipe().toPromise();
  }

  async updateDay(id:number, name:string , campusId:number): Promise <any>{
    
    let body ={
      name: name ? name : null,
      campusId : campusId ? campusId : null 
    }
    return this._http.put(`/api/settings/day/${id}`, body).pipe().toPromise();                                                                          
  }


}
