import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EnvService } from '../env/env.service';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  constructor(
    private _http: HttpClient,
    private envService: EnvService,
  ) {}

  async getCourseRegistrationStatus(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/courseregistration/status', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getCourseRegistrationCourses(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/courseregistration', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async registerCourse(courseCode: String): Promise<any> {
    let body = {
      courseCode: courseCode ? courseCode : null,
    };
    return this._http
      .post(
        this.envService.apiBaseUrl + '/api/courseregistration/register',
        body,
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  async dropCourse(courseCode: String): Promise<any> {
    let body = {
      courseCode: courseCode ? courseCode : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/courseregistration/drop', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async generateKey(
    givingCourseCode: String,
    takingCourseCode: string,
    studentId: String,
  ): Promise<any> {
    let body = {
      studentTakingRollNumber: studentId ? studentId : null,
      givingCourseCode: givingCourseCode ? givingCourseCode : null,
      takingCourseCode: takingCourseCode ? takingCourseCode : null,
    };

    return this._http
      .post(
        this.envService.apiBaseUrl + '/api/courseexchange/generatekey',
        body,
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  async getExchangeInfo(key: string): Promise<any> {
    const headers = new HttpHeaders({ key: key });
    return this._http
      .get(this.envService.apiBaseUrl + '/api/courseexchange/info', {
        withCredentials: true,
        headers: headers,
      })
      .pipe()
      .toPromise();
  }

  async exchangeCourse(key: string): Promise<any> {
    let body = {
      key: key ? key : null,
    };

    return this._http
      .post(this.envService.apiBaseUrl + '/api/courseexchange/exchange', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }
}
