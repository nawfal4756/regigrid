import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { StudentService } from './student.service';
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { StudentEntity } from 'src/core';

@Controller('student')
@ApiTags('Student')
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Get('')
  @ApiResponse({ status: 200, description: 'Records Found' })
  async getAll() {
    return await this.studentService.getAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Record Found' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  async getById(@Param('id') id: string): Promise<StudentEntity> {
    const user = await this.studentService.getById(id);
    if (user === null) {
      throw new NotFoundException();
    }
    return new StudentEntity(user);
  }

  @Get('email/:email')
  @ApiParam({ name: 'email', type: String })
  @ApiResponse({ status: 200, description: 'Record Found' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  async getInfoByEmail(@Param('email') email: string) {
    const user = await this.studentService.getInfoByEmail(email);
    if (user === null) {
      throw new NotFoundException();
    }
    return user;
  }
}
