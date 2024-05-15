import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { StudentModule } from './modules/student/student.module';
import { RepositoriesModule } from './repositories/repositories.module';
import { PrismaModule } from './utils/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { DeviceCheckMiddleware } from './utils/Middlewares/DeviceCheck.middleware';
import { AdminModule } from './modules/admin/admin.module';
import { RouterModule } from '@nestjs/core';
import { CourseRegistrationModule } from './modules/course-registration/course-registration.module';
import { BullModule } from '@nestjs/bull';
import { QueuesModule } from './modules/queues/queues.module';
import { TimetableViewModule } from './modules/timetable-view/timetable-view.module';
import { TeacherModule } from './modules/teacher/teacher.module';

@Module({
  imports: [
    PrismaModule,
    RepositoriesModule,
    AuthModule,
    StudentModule,
    AdminModule,
    CourseRegistrationModule,
    QueuesModule,
    TimetableViewModule,
    TeacherModule,
    ConfigModule.forRoot({ isGlobal: true }),
    PassportModule.register({ session: true }),
    RouterModule.register([{ path: 'admin', module: AdminModule }]),
    BullModule.forRootAsync('queue', {
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        url: config.get<string>('REDIS_URL'),
      }),
      inject: [ConfigService],
    }),
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(DeviceCheckMiddleware)
      .exclude('auth/google/(.*)')
      .forRoutes('*');
  }
}
