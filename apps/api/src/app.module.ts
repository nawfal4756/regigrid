import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { StudentModule } from './modules/student/student.module';
import { RepositoriesModule } from './repositories/repositories.module';
import { PrismaModule } from './utils/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    PrismaModule,
    RepositoriesModule,
    AuthModule,
    StudentModule,
    ConfigModule.forRoot({ isGlobal: true }),
    PassportModule.register({ session: true }),
  ],
})
export class AppModule {}
