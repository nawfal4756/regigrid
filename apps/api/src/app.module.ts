import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { StudentModule } from './modules/student/student.module';
import { RepositoriesModule } from './repositories/repositories.module';
import { PrismaModule } from './utils/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { DeviceCheckMiddleware } from './utils/Middlewares/DeviceCheck.middleware';
import { AdminModule } from './modules/admin/admin.module';
import { RouterModule } from '@nestjs/core';
import { CourseRegistrationModule } from './modules/course-registration/course-registration.module';

@Module({
  imports: [
    PrismaModule,
    RepositoriesModule,
    AuthModule,
    StudentModule,
    AdminModule,
    CourseRegistrationModule,
    ConfigModule.forRoot({ isGlobal: true }),
    PassportModule.register({ session: true }),
    RouterModule.register([{ path: 'admin', module: AdminModule }]),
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
