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

  // get batch by Id 
  async getBatchById(id : string):Promise <any>{
    if(id){
      return this._http.get(`/api/settings/batch/${id}`).pipe().toPromise();
    }
    return null ; 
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

  async getCampusById(id:string): Promise<any> {
    if(id){
      return this._http.get(`/api/settings/campus/${id}`).pipe().toPromise();
    }
    return null ; 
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

  async updateCampus(id: number ,name:string, cityId:number): Promise <any>{
    
    let body ={
      name: name ? name : null,
      cityId: cityId ? cityId : null  
    }
    return this._http.put(`/api/settings/campus/${id}`, body).pipe().toPromise();
  }


  // city
  async getCity(): Promise<any> {
    return this._http.get("/api/settings/city").pipe().toPromise(); 
  }

  async getCityById(id : string):Promise <any>{
    if(id){
      return this._http.get(`/api/settings/city/${id}`).pipe().toPromise();
    }
    return null ;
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

  async getCourseById(code: string): Promise <any>{
    if(code){
      return this._http.get(`/api/settings/course/${code}`).pipe().toPromise();
    }
    return null ;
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
    console.log("these are the stuff " , name , code , description, creditHours , courseType);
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

  async getStudentById(id: string): Promise <any>{
    if(id){
      return this._http.get(`/api/settings/student/${id}`).pipe().toPromise();
    }
    return null ;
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

  async getRoleById(id: string): Promise <any>{
    if(id){
      return this._http.get(`/api/settings/role/${id}`).pipe().toPromise();
    }
    return null ;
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
  
  async getDayById(id: string): Promise <any>{
    if(id){
      return this._http.get(`/api/settings/day/${id}`).pipe().toPromise();
    }
    return null ;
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


  // venue 
  async getVenue(): Promise<any> {
    return this._http.get("/api/settings/venue").pipe().toPromise(); 
  }

  async getVenueById(id: string): Promise <any>{
    if(id){
      return this._http.get(`/api/settings/venue/${id}`).pipe().toPromise();
    }
    return null ;
  }
  async addVenue(name:string,building:string ,capacity:number , campusId: number): Promise <any>
  {
    let body ={
      name: name ? name : null,
      campusId : campusId ? campusId : null ,
      capacity: capacity ? capacity : null , 
      building: building? building : null 
    }
    return this._http.post("/api/settings/venue", body).pipe().toPromise();
  }

  async deleteVenue (id: number): Promise <any>{
    return this._http.delete(`/api/settings/venue/${id}`).pipe().toPromise();
  }

  async updateVenue(id:number, name:string,building:string ,capacity:number , campusId: number): Promise <any>{
    console.log("Inside uppdate venue " , id , name , building , capacity , campusId);
    let body ={
      name: name ? name : null,
      building: building? building : null ,
      capacity: capacity ? capacity : null ,
      campusId : campusId ? campusId : null 
    }
    return this._http.put(`/api/settings/venue/${id}`, body).pipe().toPromise();                                                                          
  }

  // domain 
  async getDomain(): Promise<any> {
    return this._http.get("/api/settings/domain").pipe().toPromise(); 
  }

  async getDomainById(code: string): Promise <any>{
    if(code){
      return this._http.get(`/api/settings/domain/${code}`).pipe().toPromise();
    }
    return null ;
  }

  async addDomain(name:string,shortForm:string): Promise <any>
  {
    let body ={
      name: name ? name : null,
      shortForm: shortForm? shortForm : null 
    }
    return this._http.post("/api/settings/domain", body).pipe().toPromise();
  }

  async deleteDomain (code: string): Promise <any>{
    return this._http.delete(`/api/settings/domain/${code}`).pipe().toPromise();
  }

  async updateDomain(code:string,name:string,shortForm:string): Promise <any>{
    
    let body ={
      code:code? code : null , 
      name: name ? name : null,
      shortForm: shortForm ? shortForm : null  
    }
    return this._http.put(`/api/settings/domain/${code}`, body).pipe().toPromise();                                                                          
  }


  // slot
  async getSlot(): Promise<any> {
    return this._http.get("/api/settings/slot").pipe().toPromise(); 
  }

  async addSlot(name:string,startTime:Date,endTime:Date, campusId:number, dayId:number): Promise <any>
  {
    let body ={
      name: name ? name : null,
      startTime: startTime ? startTime : null , 
      endTime:endTime ? endTime : null , 
      campusId: campusId ? campusId : null, 
      dayid : dayId ? dayId : null 
    }
    return this._http.post("/api/settings/slot", body).pipe().toPromise();
  }

  async deleteSlot (id:number): Promise <any>{
    return this._http.delete(`/api/settings/slot/${id}`).pipe().toPromise();
  }

  async updateSlot(id:number,name:string,startTime:Date,endTime:Date, campusId:number, dayId:number): Promise <any>{
    
    let body ={
      id: id ? id : null , 
      name: name ? name : null,
      startTime: startTime ? startTime : null , 
      endTime:endTime ? endTime : null , 
      campusId: campusId ? campusId : null, 
      dayid : dayId ? dayId : null 
    }
    return this._http.put(`/api/settings/domain/${id}`, body).pipe().toPromise();                                                                          
  }



  // teacherr 
  // student 
  async getTeacher(): Promise<any> {
    return this._http.get("/api/teacher").pipe().toPromise(); 
  }

  async addTeacher(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>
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

  async deleteTeacher (code: number): Promise <any>{
    return this._http.delete(`/api/settings/course/${code}`).pipe().toPromise();
  }

  async updateTeacher(name: string, code :string , description: string , creditHours:number ,courseType: string ): Promise <any>{
    
    let body ={
      name: name ? name : null,
      code: code ? code : null , 
      description: description ? description : null , 
      creditHours: creditHours? creditHours : null ,
      courseType: courseType ? courseType : null  
    }

    return this._http.put(`/api/settings/course/${code}`, body).pipe().toPromise();                                                                          
  }
}
