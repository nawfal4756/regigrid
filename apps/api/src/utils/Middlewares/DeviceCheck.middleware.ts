import { Injectable, NestMiddleware } from '@nestjs/common';
import { Admin, Student, Teacher } from '@prisma/client';
import { Request, Response } from 'express';
import { UserDTO } from 'src/core';

@Injectable()
export class DeviceCheckMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    const user = req.user as UserDTO<Student | Admin | Teacher>;
    if (req.session && user) {
      if ((req.session as any).deviceId != req.headers['user-agent']) {
        req.session.destroy((err) => {
          console.log(err);
        });
      } else {
        req.sessionStore.all((err, sessions) => {
          if (err) {
            console.log(err);
          }
          for (const sessionID in sessions) {
            if (
              sessions[sessionID].deviceId != req.headers['user-agent'] &&
              user.user.email == sessions[sessionID].passport.user.user.email
            ) {
              req.sessionStore.destroy(sessionID, (err) => {
                console.log(err);
              });
            }
          }
        });
      }
    }
    next();
  }
}
