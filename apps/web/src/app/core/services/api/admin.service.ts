import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { EnvService } from '../env/env.service';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  updatedValue: EventEmitter<any> = new EventEmitter();
  constructor(
    private _http: HttpClient,
    private envService: EnvService,
  ) {}

  // batches
  async getBatches(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/batch', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // get batch by Id
  async getBatchById(id: string): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/batch/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addBatches(name: string): Promise<any> {
    // console.log('THis is teh batch name' ,name );
    let body = {
      name: name ? name : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/batch', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteBatch(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/batch/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateBatch(id: number, name: string): Promise<any> {
    let body = {
      name: name ? name : null,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/batch/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // campus
  async getCampus(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/campus', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getCampusById(id: string): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/campus/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addCampus(name: string, cityId: number): Promise<any> {
    // console.log('THis is teh batch name' ,name );
    let body = {
      name: name ? name : null,
      cityId: cityId ? cityId : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/campus', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteCampus(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/campus/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateCampus(id: number, name: string, cityId: number): Promise<any> {
    let body = {
      name: name ? name : null,
      cityId: cityId ? cityId : null,
    };
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/campus/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // city
  async getCity(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/city', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getCityById(id: string): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/city/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addCity(name: string): Promise<any> {
    // console.log('THis is teh batch name' ,name );
    let body = {
      name: name ? name : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/city', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteCity(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/city/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateCity(id: number, name: string): Promise<any> {
    let body = {
      name: name ? name : null,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/city/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // courses -getCourses
  async getCourses(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/course', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getCourseById(code: string): Promise<any> {
    if (code) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/course/${code}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addCourse(
    name: string,
    code: string,
    description: string,
    creditHours: number,
    courseType: number[],
    preReqIds: string[],
    labCourseId: string,
    minCreditHours: number,
  ): Promise<any> {
    console.log(
      'these are the stuff ',
      name,
      code,
      description,
      creditHours,
      courseType,
      preReqIds,
      labCourseId,
      minCreditHours,
    );
    let body = {
      name: name ? name : null,
      code: code ? code : null,
      description: description ? description : null,
      creditHours: creditHours ? creditHours : null,
      courseTypeIds: courseType ? courseType : null,
      preReqIds: preReqIds ? preReqIds : null,
      labCourseId: labCourseId ? labCourseId : null,
      minCreditHours: minCreditHours ? minCreditHours : null,
    };
    console.log('this is the body ', body);
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/course', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteCourse(code: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/course/${code}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateCourse(
    name: string,
    code: string,
    description: string,
    creditHours: number,
    courseTypeIds: number[],
    preReqIds: string[],
    labCourseId: string,
    minCreditHours: number,
  ): Promise<any> {
    console.log(
      'these are the stuff ',
      name,
      code,
      description,
      creditHours,
      courseTypeIds,
      preReqIds,
      labCourseId,
      minCreditHours,
    );
    let body = {
      name: name ? name : null,
      code: code ? code : null,
      description: description ? description : null,
      creditHours: creditHours ? creditHours : null,
      courseTypeIds: courseTypeIds ? courseTypeIds : null,
      preReqIds: preReqIds ? preReqIds : null,
      labCourseId: labCourseId ? labCourseId : null,
      minCreditHours: minCreditHours ? minCreditHours : null,
    };
    console.log('this is the body ', body);
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/course/${code}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // student
  async getStudents(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/student', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getStudentById(id: string): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/student/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addStudent(
    name: string,
    code: string,
    description: string,
    creditHours: number,
    courseType: string,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      code: code ? code : null,
      description: description ? description : null,
      creditHours: creditHours ? creditHours : null,
      courseType: courseType ? courseType : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/course', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteStudent(code: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/course/${code}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateStudent(
    name: string,
    code: string,
    description: string,
    creditHours: number,
    courseType: string,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      code: code ? code : null,
      description: description ? description : null,
      creditHours: creditHours ? creditHours : null,
      courseType: courseType ? courseType : null,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/course/${code}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // roles - getRoles
  async getRoles(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/roles', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getRoleById(id: number): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/roles/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addRole(
    name: string,
    adminRights: boolean,
    attendanceEditRights: boolean,
    courseRegistrationRights: boolean,
    timetableRights: boolean,
    studentRecordEditRights: boolean,
    timetableRecordsRights: boolean,
    logViewRights: boolean,
    teacherRecordEditRights: boolean,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      adminRights: adminRights ? adminRights : false,
      attendanceEditRights: attendanceEditRights ? attendanceEditRights : false,
      timetableRights: timetableRights ? timetableRights : false,

      teacherRecordEditRights: teacherRecordEditRights
        ? teacherRecordEditRights
        : false,
      studentRecordEditRights: studentRecordEditRights
        ? studentRecordEditRights
        : false,
      courseRegistrationRights: courseRegistrationRights
        ? courseRegistrationRights
        : false,
      timetableRecordsRights: timetableRecordsRights
        ? timetableRecordsRights
        : false,
      logViewRights: logViewRights ? logViewRights : false,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/roles', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteRole(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/roles/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateRole(
    id: number,
    name: string,
    adminRights: boolean,
    attendanceEditRights: boolean,
    courseRegistrationRights: boolean,
    timetableRights: boolean,
    studentRecordEditRights: boolean,
    timetableRecordsRights: boolean,
    logViewRights: boolean,
    teacherRecordEditRights: boolean,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      adminRights: adminRights ? adminRights : false,
      attendanceEditRights: attendanceEditRights ? attendanceEditRights : false,
      courseRegistrationRights: courseRegistrationRights
        ? courseRegistrationRights
        : false,
      timetableRights: timetableRights ? timetableRights : false,
      timetableRecordsRights: timetableRecordsRights
        ? timetableRecordsRights
        : false,
      logViewRights: logViewRights ? logViewRights : false,
      studentRecordEditRights: studentRecordEditRights
        ? studentRecordEditRights
        : false,
      teacherRecordEditRights: teacherRecordEditRights
        ? teacherRecordEditRights
        : false,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/roles/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // days - getDay
  async getdays(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/day', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getDayById(id: string): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/day/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addDay(name: string, campusId: number): Promise<any> {
    let body = {
      name: name ? name : null,
      campusId: campusId ? campusId : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/day', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteDay(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/day/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateDay(id: number, name: string, campusId: number): Promise<any> {
    let body = {
      name: name ? name : null,
      campusId: campusId ? campusId : null,
    };
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/day/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // venue
  async getVenue(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/venue', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getVenueById(id: string): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/venue/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async getVenueByCampusId(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + `/api/admin/venue/campus`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async addVenue(
    name: string,
    building: string,
    capacity: number,
    campusId: number,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      campusId: campusId ? campusId : null,
      capacity: capacity ? capacity : null,
      building: building ? building : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/venue', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteVenue(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/venue/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateVenue(
    id: number,
    name: string,
    building: string,
    capacity: number,
    campusId: number,
  ): Promise<any> {
    console.log(
      'Inside uppdate venue ',
      id,
      name,
      building,
      capacity,
      campusId,
    );
    let body = {
      name: name ? name : null,
      building: building ? building : null,
      capacity: capacity ? capacity : null,
      campusId: campusId ? campusId : null,
    };
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/venue/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // domain
  async getDomain(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/domain', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getDomainById(code: string): Promise<any> {
    if (code) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/domain/${code}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addDomain(name: string, shortForm: string): Promise<any> {
    let body = {
      name: name ? name : null,
      shortForm: shortForm ? shortForm : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/domain', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteDomain(code: string): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/domain/${code}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateDomain(
    code: string,
    name: string,
    shortForm: string,
  ): Promise<any> {
    let body = {
      code: code ? code : null,
      name: name ? name : null,
      shortForm: shortForm ? shortForm : null,
    };
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/domain/${code}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // slot
  async getSlot(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/slot', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getSlotByDayId(dayId: number): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/slot/campus/day/' + dayId, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async addSlot(
    name: string,
    startTime: string,
    endTime: string,
    campusId: number,
    dayId: number,
  ): Promise<any> {
    console.log(dayId);
    let body = {
      name: name ? name : null,
      startTime: startTime ? startTime : null,
      endTime: endTime ? endTime : null,
      campusId: campusId ? campusId : null,
      dayId: dayId ? dayId : null,
    };
    console.log('Add Slot Body', body);
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/slot', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteSlot(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/slot/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateSlot(
    id: number,
    name: string,
    startTime: Date,
    endTime: Date,
    campusId: number,
    dayId: number,
  ): Promise<any> {
    let body = {
      id: id ? id : null,
      name: name ? name : null,
      startTime: startTime ? startTime : null,
      endTime: endTime ? endTime : null,
      campusId: campusId ? campusId : null,
      dayid: dayId ? dayId : null,
    };
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/domain/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // teacherr
  // student
  async getTeacher(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/teacher', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async addTeacher(
    name: string,
    code: string,
    description: string,
    creditHours: number,
    courseType: string,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      code: code ? code : null,
      description: description ? description : null,
      creditHours: creditHours ? creditHours : null,
      courseType: courseType ? courseType : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/course', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteTeacher(code: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/course/${code}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateTeacher(
    name: string,
    code: string,
    description: string,
    creditHours: number,
    courseType: string,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      code: code ? code : null,
      description: description ? description : null,
      creditHours: creditHours ? creditHours : null,
      courseType: courseType ? courseType : null,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/course/${code}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  //study Plan
  async getStudyPlanById(id: number): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/studyPlan/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addStudyPlan(
    shortForm: string,
    batchId: number,
    minCreditHours: number,
  ): Promise<any> {
    let body = {
      shortForm: shortForm ? shortForm : null,
      batchId: batchId ? batchId : null,
      minCreditHours: minCreditHours ? minCreditHours : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/studyplan', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateStudyPlan(
    id: number,
    shortForm: string,
    batchId: number,
    minCreditHours: number,
  ): Promise<any> {
    let body = {
      id: id ? id : null,
      shortForm: shortForm ? shortForm : null,
      batchId: batchId ? batchId : null,
      minCreditHours: minCreditHours ? minCreditHours : null,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/studyplan/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteStudyPlan(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/studyplan/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getStudyPlan(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/studyplan', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  //Study Plan Course
  async getStudyPlanCourse(studyPlanId: number): Promise<any> {
    if (studyPlanId) {
      return this._http
        .get(
          this.envService.apiBaseUrl +
            `/api/admin/studyplancourse/${studyPlanId}`,
          { withCredentials: true },
        )
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addStudyPlanCourse(
    semesterId: number,
    studyPlanId: number,
    courseId: string,
  ): Promise<any> {
    let body = {
      semesterNumber: semesterId ? semesterId : null,
      studyPlanId: studyPlanId ? studyPlanId : null,
      courseId: courseId ? courseId : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/studyplancourse', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteStudyPlanCourse(
    studyPlanId: number,
    courseId: string,
  ): Promise<any> {
    return this._http
      .delete(
        this.envService.apiBaseUrl +
          `/api/admin/studyplancourse/studyplan/${studyPlanId}/course/${courseId}`,
        { withCredentials: true },
      )
      .pipe()
      .toPromise();
  }

  //Study Plan Elective
  async getStudyPlanElectives(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/studyplanelective', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getStudyPlanElective(studyPlanId: number): Promise<any> {
    if (studyPlanId) {
      return this._http
        .get(
          this.envService.apiBaseUrl +
            `/api/admin/studyplanelective/${studyPlanId}`,
          {
            withCredentials: true,
          },
        )
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addStudyPlanElective(
    semesterNumber: number,
    studyPlanId: number,
    courseTypeId: number,
  ): Promise<any> {
    let body = {
      semesterNumber: semesterNumber ? semesterNumber : null,
      studyPlanId: studyPlanId ? studyPlanId : null,
      courseTypeId: courseTypeId ? courseTypeId : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/studyplanelective', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteStudyPlanElective(
    studyPlanId: number,
    courseId: string,
    courseTypeId: number,
  ): Promise<any> {
    return this._http
      .delete(
        this.envService.apiBaseUrl +
          `/api/admin/studyplanelective/studyplan/${studyPlanId}/coursetype/${courseTypeId}`,
        { withCredentials: true },
      )
      .pipe()
      .toPromise();
  }

  // course semester
  async getCourseSemester(domainShortForm: string): Promise<any> {
    if (domainShortForm) {
      return this._http
        .get(
          this.envService.apiBaseUrl +
            `/api/admin/coursesemester/${domainShortForm}`,
          { withCredentials: true },
        )
        .pipe()
        .toPromise();
    }
    return null;
  }

  async getCourseSemesters(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + `/api/admin/coursesemester`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
    return null;
  }

  async deleteCourseSemester(courseCode: string): Promise<any> {
    return this._http
      .delete(
        this.envService.apiBaseUrl + `/api/admin/coursesemester/${courseCode}`,
        { withCredentials: true },
      )
      .pipe()
      .toPromise();
  }

  async addCourseSemester(courseId: string, domainId: string): Promise<any> {
    let body = {
      courseId: courseId ? courseId : null,
      domainId: domainId ? domainId : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/coursesemester', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // semester
  async getSemester(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/semester', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getSemesterById(id: number): Promise<any> {
    if (id) {
      return this._http
        .get(this.envService.apiBaseUrl + `/api/admin/semester/${id}`, {
          withCredentials: true,
        })
        .pipe()
        .toPromise();
    }
    return null;
  }

  async addSemester(name: string, active: boolean): Promise<any> {
    let body = {
      name: name ? name : null,
      active: active ? active : false,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/semester', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteSemester(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/semester/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateSemester(
    id: number,
    name: string,
    active: boolean,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      active: active ? active : false,
    };

    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/semester/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  // get all courseTypes
  async getCourseTypes(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/coursetype', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getCourseRegistrationStatus(): Promise<any> {
    return this._http
      .get(
        this.envService.apiBaseUrl + '/api/admin/settings/courseregistration',
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  async getTimetableGenerationStatus(): Promise<any> {
    return this._http
      .get(
        this.envService.apiBaseUrl + '/api/admin/settings/timetablegeneration',
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  async updateCourseRegistrationStatus(status: boolean): Promise<any> {
    let body = {
      value: status,
    };

    return this._http
      .put(
        this.envService.apiBaseUrl + '/api/admin/settings/courseregistration',
        body,
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  async updateCourseRegistrationListStatus(status: boolean): Promise<any> {
    let body = {
      value: status,
    };

    return this._http
      .put(
        this.envService.apiBaseUrl +
          '/api/admin/settings/courseregistrationlist',
        body,
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  async updateTimetableGenerationStatus(status: boolean): Promise<any> {
    let body = {
      value: status,
    };

    return this._http
      .put(
        this.envService.apiBaseUrl + '/api/admin/settings/timetablegeneration',
        body,
        {
          withCredentials: true,
        },
      )
      .pipe()
      .toPromise();
  }

  //section
  async getSection(): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + '/api/admin/section', {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async getSectionById(id: number): Promise<any> {
    return this._http
      .get(this.envService.apiBaseUrl + `/api/admin/section/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async addSection(
    name: string,
    courseSemesterId: number,
    teacherEmail: string,
    strength: number,
    availableSeats: number,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      courseSemesterId: courseSemesterId ? courseSemesterId : null,
      teacherEmail: teacherEmail ? teacherEmail : null,
      strength: strength ? strength : null,
      availableSeats: availableSeats ? availableSeats : null,
    };
    return this._http
      .post(this.envService.apiBaseUrl + '/api/admin/section', body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async deleteSection(id: number): Promise<any> {
    return this._http
      .delete(this.envService.apiBaseUrl + `/api/admin/section/${id}`, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }

  async updateSection(
    id: number,
    name: string,
    courseSemesterId: number,
    teacherEmail: string,
    strength: number,
    availableSeats: number,
  ): Promise<any> {
    let body = {
      name: name ? name : null,
      courseSemesterId: courseSemesterId ? courseSemesterId : null,
      teacherEmail: teacherEmail ? teacherEmail : null,
      strength: strength ? strength : null,
      availableSeats: availableSeats ? availableSeats : null,
    };
    return this._http
      .put(this.envService.apiBaseUrl + `/api/admin/section/${id}`, body, {
        withCredentials: true,
      })
      .pipe()
      .toPromise();
  }
}
