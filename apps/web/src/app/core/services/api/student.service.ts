import { HttpClient } from '@angular/common/http';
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
}
