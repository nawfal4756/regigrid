import { Injectable } from '@angular/core';
import { CourseExchange } from '../../models';
import { AdminMappingService } from './admin-mapping.service';

@Injectable({
  providedIn: 'root',
})
export class StudentMappingService {
  constructor(private _adminMapping: AdminMappingService) {}

  mapCourseExchange(res: any): CourseExchange {
    const resData = res ? res : null;
    const isCourseExchange = new CourseExchange();

    if (resData) {
      isCourseExchange.id = resData.id ? resData.id : null;
      isCourseExchange.studentGivingRollNumber = resData.studentGivingRollNumber
        ? resData.studentGivingRollNumber
        : null;
      isCourseExchange.studentTakingRollNumber = resData.studentTakingRollNumber
        ? resData.studentTakingRollNumber
        : null;
      isCourseExchange.givingCourseCode = resData.givingCourseCode
        ? resData.givingCourseCode
        : null;
      isCourseExchange.givingCourse = resData.givingCourse
        ? this._adminMapping.mapCourse(resData.givingCourse)
        : null;
      isCourseExchange.takingCourseCode = resData.takingCourseCode
        ? resData.takingCourseCode
        : null;
      isCourseExchange.takingCourse = resData.takingCourse
        ? this._adminMapping.mapCourse(resData.takingCourse)
        : null;
      isCourseExchange.key = resData.key ? resData.key : null;
      isCourseExchange.exchangeStatus = resData.exchangeStatus
        ? resData.exchangeStatus
        : null;
      isCourseExchange.createdAt = resData.createdAt ? resData.createdAt : null;
      isCourseExchange.updatedAt = resData.updatedAt ? resData.updatedAt : null;
    }

    return isCourseExchange;
  }
}
