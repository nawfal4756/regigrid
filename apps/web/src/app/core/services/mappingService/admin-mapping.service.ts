import { Injectable } from '@angular/core';
import {
  CourseModel,
  CourseSemesterModel,
  SemesterModel,
  StudyPlanCourseModel,
  StudyPlanElectiveModel,
  StudyPlanModel,
} from 'types';
import { TeacherModel } from 'types';
import { DayModel } from 'types';
import { RolesModel } from 'types';
import { CourseCourseTypeModel } from 'types';
import { CourseTypeModel } from 'types';
import { SlotModel } from 'types';
import { DomainModel } from 'types';
import { VenueModel } from 'types';
import { StudentModel } from 'types';
import { CityModel } from 'types';
import { CampusModel } from 'types';
import { BatchModel } from 'types';

@Injectable({
  providedIn: 'root',
})
export class AdminMappingService {
  constructor() {}

  mapBatch(res: any): BatchModel {
    const resData = res ? res : null;
    const isBatch = new BatchModel();

    if (res) {
      isBatch.id = resData.id ? resData.id : null;
      isBatch.name = resData.name ? resData.name : null;
    }

    return isBatch;
  }

  mapCampus(res: any): CampusModel {
    const resData = res ? res : null;
    const isCampus = new CampusModel();
    if (res) {
      isCampus.id = resData.id ? resData.id : null;
      isCampus.name = resData.name ? resData.name : null;
      isCampus.cityId = resData.cityId ? resData.cityId : null;
      isCampus.city = resData.city ? this.mapCity(resData.city) : null;
    }

    return isCampus;
  }

  mapCity(res: any): CityModel {
    const resData = res ? res : null;
    const isCity = new CityModel();

    if (res) {
      isCity.id = resData.id ? resData.id : null;
      isCity.name = resData.name ? resData.name : null;
    }

    return isCity;
  }

  mapCourse(res: any): CourseModel {
    const resData = res ? res : null;
    const isCourse = new CourseModel();

    if (res) {
      isCourse.code = resData.code ? resData.code : null;
      isCourse.name = resData.name ? resData.name : null;
      isCourse.description = resData.description ? resData.description : null;
      isCourse.creditHours = resData.creditHours ? resData.creditHours : null;

      const isC: CourseCourseTypeModel[] = [];
      if (resData.courseCourseTypes) {
        resData.courseCourseTypes.forEach((courseCourseType: any) => {
          isC.push(this.mapCourseCourseType(courseCourseType));
        });
        isCourse.courseCourseType = isC;
      }
    }

    return isCourse;
  }

  mapCourseCourseType(res: any): CourseCourseTypeModel {
    const resData = res ? res : null;
    const isCCtype = new CourseCourseTypeModel();

    if (res) {
      isCCtype.courseId = resData.courseId ? resData.courseId : null;
      isCCtype.courseTypeId = resData.courseTypeId
        ? resData.courseTypeId
        : null;
      isCCtype.courseType = resData.courseType
        ? this.mapCourseType(resData.courseType)
        : null;
    }

    return isCCtype;
  }

  mapCourseType(res: any): CourseTypeModel {
    const resData = res ? res : null;
    const isCtype = new CourseTypeModel();

    if (res) {
      isCtype.id = resData.id ? resData.id : null;
      isCtype.name = resData.name ? resData.name : null;
    }

    return isCtype;
  }

  mapStudent(res: any): StudentModel {
    const resData = res ? res : null;
    const isStudent = new StudentModel();
    if (res) {
      isStudent.rollNumber = resData.rollNumber ? resData.rollNumber : null;
      isStudent.name = resData.name ? resData.name : null;
      isStudent.email = resData.email ? resData.email : null;
      isStudent.profilePicture = resData.profilePicture
        ? resData.profilePicture
        : null;
      isStudent.batchId = resData.batchId ? resData.batchId : null;
      isStudent.cgpa = resData.cgpa ? resData.cgpa : null;
    }

    return isStudent;
  }

  mapTeacher(res: any): TeacherModel {
    const resData = res ? res : null;
    const isTeacher = new TeacherModel();
    if (res) {
      isTeacher.id = resData.id ? resData.id : null;
      isTeacher.name = resData.name ? resData.name : null;
      isTeacher.email = resData.email ? resData.email : null;
      isTeacher.profilePicture = resData.profilePicture
        ? resData.profilePicture
        : null;
      isTeacher.campusId = resData.campusId ? resData.campusId : null;
      isTeacher.teacherRoom = resData.teacherRoom ? resData.teacherRoom : null;
      isTeacher.deviceId = resData.deviceId ? resData.deviceId : null;
    }
    return isTeacher;
  }

  mapVenue(res: any): VenueModel {
    const resData = res ? res : null;
    const isVenue = new VenueModel();

    if (res) {
      isVenue.id = resData.id ? resData.id : null;
      isVenue.name = resData.name ? resData.name : null;
      isVenue.building = resData.building ? resData.building : null;
      isVenue.capacity = resData.capacity ? resData.capacity : null;
      isVenue.campusId = resData.campusId ? resData.campusId : null;
      isVenue.campus = resData.campus ? this.mapCampus(resData.campus) : null;
    }

    return isVenue;
  }

  mapDay(res: any): DayModel {
    const resData = res ? res : null;
    const isDay = new DayModel();

    if (res) {
      isDay.id = resData.id ? resData.id : null;
      isDay.name = resData.name ? resData.name : null;
      isDay.campusId = resData.campusId ? resData.campusId : null;
      isDay.campus = resData.campus ? this.mapCampus(resData.campus) : null;
    }
    return isDay;
  }

  mapDomain(res: any): DomainModel {
    const resData = res ? res : null;
    const isDomain = new DomainModel();
    if (res) {
      isDomain.name = resData.name ? resData.name : null;
      isDomain.shortForm = resData.shortForm ? resData.shortForm : null;
    }

    return isDomain;
  }

  mapRoles(res: any): RolesModel {
    const resData = res ? res : null;
    const isRole = new RolesModel();

    if (res) {
      isRole.id = resData.id ? resData.id : null;
      isRole.name = resData.name ? resData.name : null;
      isRole.adminRights = resData.adminRights ? resData.adminRights : null;
      isRole.attendanceEditRights = resData.attendanceEditRights
        ? resData.attendanceEditRights
        : null;
      isRole.courseRegistrationRights = resData.courseRegistrationRights
        ? resData.courseRegistrationRights
        : null;
      isRole.timetableRights = resData.timetableRights
        ? resData.timetableRights
        : null;
      isRole.timetableRecordsRights = resData.timetableRecordsRights
        ? resData.timetableRecordsRights
        : null;
      isRole.logViewRights = resData.logViewRights
        ? resData.logViewRights
        : null;
      isRole.studentRecordEditRights = resData.studentRecordEditRights
        ? resData.studentRecordEditRights
        : null;
      isRole.teacherRecordEditRights = resData.teacherRecordEditRights
        ? resData.teacherRecordEditRights
        : null;
    }

    return isRole;
  }

  mapSlot(res: any): SlotModel {
    const resData = res ? res : null;
    const isSlot = new SlotModel();

    if (res) {
      isSlot.id = resData.id ? resData.id : null;
      isSlot.name = resData.name ? resData.name : null;
      isSlot.startTime = resData.startTime ? resData.startTime : null;
      isSlot.endTime = resData.endTime ? resData.endTime : null;
      isSlot.campusId = resData.campusId ? resData.campusId : null;
      isSlot.campus = resData.campus ? this.mapCampus(resData.campus) : null;
      isSlot.dayId = resData.dayId ? resData.dayId : null;
      isSlot.day = resData.day ? this.mapDay(resData.day) : null;
    }

    return isSlot;
  }

  mapStudyPlan(res: any): StudyPlanModel {
    const resData = res ? res : null;
    const isStudyPlan = new StudyPlanModel();
    if (res) {
      isStudyPlan.id = resData.id ? resData.id : null;
      isStudyPlan.shortForm = resData.shortForm ? resData.shortForm : null;
      isStudyPlan.batchId = resData.batchId ? resData.batchId : null;
      isStudyPlan.minCreditHours = resData.minCreditHours
        ? resData.minCreditHours
        : null;
      isStudyPlan.batch = resData.batch ? resData.batch : null;
      isStudyPlan.domain = resData.domain ? resData.domain : null;
    }

    return isStudyPlan;
  }

  //study Plan Course
  mapStudyPlanCourse(res: any): StudyPlanCourseModel {
    const resData = res ? res : null;
    const isStudyPlanCourse = new StudyPlanCourseModel();
    if (res) {
      isStudyPlanCourse.studyPlanId = resData.studyPlanId
        ? resData.studyPlanId
        : null;
      isStudyPlanCourse.studyPlan = resData.studyPlan
        ? resData.studyPlan
        : null;
      isStudyPlanCourse.courseId = resData.courseId ? resData.courseId : null;
      isStudyPlanCourse.course = resData.course ? resData.course : null;
      isStudyPlanCourse.semesterNumber = resData.semesterNumber
        ? resData.semesterNumber
        : null;
    }

    return isStudyPlanCourse;
  }

  mapSemester(res: any): SemesterModel {
    const resData = res ? res : null;
    const sem = new SemesterModel();

    if (res) {
      sem.id = resData.id ? resData.id : null;
      sem.name = resData.name ? resData.name : null;
      sem.active = resData.active ? resData.active : null;
    }

    return sem;
  }

  mapCourseSemester(res: any): CourseSemesterModel {
    const resData = res ? res : null;
    const isCourseSemester = new CourseSemesterModel();

    if (res) {
      isCourseSemester.courseId = resData.courseId ? resData.courseId : null;
      isCourseSemester.course = resData.course
        ? this.mapCourse(resData.course)
        : null;
      isCourseSemester.semesterId = resData.semesterId
        ? resData.semesterId
        : null;
      isCourseSemester.semester = resData.semester
        ? this.mapSemester(resData.semester)
        : null;
      isCourseSemester.campusId = resData.campusId ? resData.campusId : null;
      isCourseSemester.campus = resData.campus
        ? this.mapCampus(resData.campus)
        : null;
      isCourseSemester.domainId = resData.domainId ? resData.domainId : null;
      isCourseSemester.domain = resData.domain
        ? this.mapDomain(resData.domain)
        : null;
    }

    return isCourseSemester;
  }
}
