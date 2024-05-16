import { Injectable } from '@angular/core';
import {
  Batch,
  Campus,
  City,
  Course,
  CourseCourseType,
  CourseSemester,
  CourseType,
  Day,
  Domain,
  Roles,
  Semester,
  Slot,
  Student,
  StudyPlan,
  StudyPlanCourse,
  StudyPlanElective,
  Teacher,
  User,
  Venue,
} from '../../models';
import { PreRequisite } from '../../models/PreRequisite.model';
import { Section } from '../../models/Section.model';

@Injectable({
  providedIn: 'root',
})
export class AdminMappingService {
  constructor() {}

  mapUser(res: any): User {
    const resData = res ? res : null;
    const isUser = new User();

    if (res) {
      isUser.email = resData.email ? resData.email : null;
      isUser.name = resData.name ? resData.name : null;
      isUser.role = resData.role ? resData.role : null;
    }

    return isUser;
  }

  mapBatch(res: any): Batch {
    const resData = res ? res : null;
    const isBatch = new Batch();

    if (res) {
      isBatch.id = resData.id ? resData.id : null;
      isBatch.name = resData.name ? resData.name : null;
    }

    return isBatch;
  }

  mapCampus(res: any): Campus {
    const resData = res ? res : null;
    const isCampus = new Campus();
    if (res) {
      isCampus.id = resData.id ? resData.id : null;
      isCampus.name = resData.name ? resData.name : null;
      isCampus.cityId = resData.cityId ? resData.cityId : null;
      isCampus.city = resData.city ? this.mapCity(resData.city) : null;
    }

    return isCampus;
  }

  mapCity(res: any): City {
    const resData = res ? res : null;
    const isCity = new City();

    if (res) {
      isCity.id = resData.id ? resData.id : null;
      isCity.name = resData.name ? resData.name : null;
    }

    return isCity;
  }

  mapCourse(res: any): Course {
    const resData = res ? res : null;
    const isCourse = new Course();

    if (res) {
      isCourse.code = resData.code ? resData.code : null;
      isCourse.name = resData.name ? resData.name : null;
      isCourse.description = resData.description ? resData.description : null;
      isCourse.creditHours = resData.creditHours ? resData.creditHours : null;
      isCourse.labCourseId = resData.labCourseId ? resData.labCourseId : null;
      isCourse.minCreditHours = resData.minCreditHours
        ? resData.minCreditHours
        : null;

      const isC: CourseCourseType[] = [];
      if (resData.courseCourseType) {
        resData.courseCourseType.forEach((courseCourseType: any) => {
          isC.push(this.mapCourseCourseType(courseCourseType));
        });
        isCourse.courseCourseType = isC;
      }

      const isP: PreRequisite[] = [];
      if (resData.coursesPreReq) {
        resData.coursesPreReq.forEach((preRequisite: any) => {
          isP.push(this.mapPreRequisite(preRequisite));
        });
        isCourse.preRequisite = isP;
      }
    }

    return isCourse;
  }

  mapCourseCourseType(res: any): CourseCourseType {
    const resData = res ? res : null;
    const isCCtype = new CourseCourseType();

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

  mapCourseType(res: any): CourseType {
    const resData = res ? res : null;
    const isCtype = new CourseType();

    if (res) {
      isCtype.id = resData.id ? resData.id : null;
      isCtype.name = resData.name ? resData.name : null;
    }

    return isCtype;
  }

  mapPreRequisite(res: any): PreRequisite {
    const resData = res ? res : null;
    const isPreReq = new PreRequisite();

    if (res) {
      isPreReq.courseCode = resData.courseCode ? resData.courseCode : null;
      isPreReq.preRequisiteCode = resData.preRequisiteCode
        ? resData.preRequisiteCode
        : null;
    }

    return isPreReq;
  }

  mapStudent(res: any): Student {
    const resData = res ? res : null;
    const isStudent = new Student();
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

  mapTeacher(res: any): Teacher {
    const resData = res ? res : null;
    const isTeacher = new Teacher();
    if (res) {
      isTeacher.name = resData.name ? resData.name : null;
      isTeacher.email = resData.email ? resData.email : null;
      isTeacher.profilePicture = resData.profilePicture
        ? resData.profilePicture
        : null;
      isTeacher.campusId = resData.campusId ? resData.campusId : null;
      isTeacher.teacherRoom = resData.teacherRoom ? resData.teacherRoom : null;
    }
    return isTeacher;
  }

  mapVenue(res: any): Venue {
    const resData = res ? res : null;
    const isVenue = new Venue();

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

  mapDay(res: any): Day {
    const resData = res ? res : null;
    const isDay = new Day();

    if (res) {
      isDay.id = resData.id ? resData.id : null;
      isDay.name = resData.name ? resData.name : null;
      isDay.campusId = resData.campusId ? resData.campusId : null;
      isDay.campus = resData.campus ? this.mapCampus(resData.campus) : null;
    }
    return isDay;
  }

  mapDomain(res: any): Domain {
    const resData = res ? res : null;
    const isDomain = new Domain();
    if (res) {
      isDomain.name = resData.name ? resData.name : null;
      isDomain.shortForm = resData.shortForm ? resData.shortForm : null;
    }

    return isDomain;
  }

  mapRoles(res: any): Roles {
    const resData = res ? res : null;
    const isRole = new Roles();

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

  mapSlot(res: any): Slot {
    const resData = res ? res : null;
    const isSlot = new Slot();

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

  mapStudyPlan(res: any): StudyPlan {
    const resData = res ? res : null;
    const isStudyPlan = new StudyPlan();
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
  mapStudyPlanCourse(res: any): StudyPlanCourse {
    const resData = res ? res : null;
    const isStudyPlanCourse = new StudyPlanCourse();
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

  mapStudyPlanElective(res: any): StudyPlanElective {
    const resData = res ? res : null;
    const isStudyPlanElective = new StudyPlanElective();
    if (res) {
      isStudyPlanElective.studyPlanId = resData.studyPlanId
        ? resData.studyPlanId
        : null;
      isStudyPlanElective.studyPlan = resData.studyPlan
        ? resData.studyPlan
        : null;
      isStudyPlanElective.courseTypeId = resData.courseTypeId
        ? resData.courseTypeId
        : null;
      isStudyPlanElective.courseType = resData.courseType
        ? resData.courseType
        : null;
      isStudyPlanElective.semesterNumber = resData.semesterNumber
        ? resData.semesterNumber
        : null;
    }

    return isStudyPlanElective;
  }

  mapSemester(res: any): Semester {
    const resData = res ? res : null;
    const sem = new Semester();

    if (res) {
      sem.id = resData.id ? resData.id : null;
      sem.name = resData.name ? resData.name : null;
      sem.active = resData.active ? resData.active : null;
    }

    return sem;
  }

  mapCourseSemester(res: any): CourseSemester {
    const resData = res ? res : null;
    const isCourseSemester = new CourseSemester();

    if (res) {
      isCourseSemester.courseId = resData.courseId ? resData.courseId : null;
      isCourseSemester.course = resData.course
        ? this.mapCourse(resData.course)
        : null;
      isCourseSemester.semesterId = resData.semesterId
        ? resData.semesterId
        : null;
      isCourseSemester.id = resData.id ? resData.id : null;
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
      isCourseSemester.registered = resData.registered
        ? resData.registered
        : null;
      isCourseSemester.available = resData.available;
    }

    return isCourseSemester;
  }

  mapSection(res: any): Section {
    const resData = res ? res : null;
    const sec = new Section();

    if (res) {
      sec.id = resData.id ? resData.id : null;
      sec.availableSeats = resData.availableSeats
        ? resData.availableSeats
        : null;
      sec.courseSemesterId = resData.courseSemesterId
        ? resData.courseSemesterId
        : null;
      sec.courseSemester = resData.courseSemester
        ? this.mapCourseSemester(resData.courseSemester)
        : null;
      sec.name = resData.name ? resData.name : null;
      sec.strength = resData.strength ? resData.strength : null;
      sec.teacherEmail = resData.teacherEmail ? resData.teacherEmail : null;
      sec.teacher = resData.teacher ? this.mapTeacher(resData.teacher) : null;
    }

    return sec;
  }
}
