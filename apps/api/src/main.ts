import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as session from 'express-session';
import RedisStore from 'connect-redis';
import { createClient } from 'redis';
import * as passport from 'passport';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { createMap } from '@automapper/core';
import {
  CourseEntity,
  CourseExchangeDTO,
  CourseExchangeEntity,
  mapper,
} from './core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //mappings
  createMap(mapper, CourseEntity, CourseEntity);
  createMap(mapper, CourseExchangeEntity, CourseExchangeDTO);

  const configService = app.get(ConfigService);
  const redisClient = createClient({
    url: configService.get<string>('REDIS_URL'),
  });
  redisClient.connect();

  const redisStore = new RedisStore({ client: redisClient });

  app.setGlobalPrefix(configService.get<string>('GLOBAL_PREFIX'));
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  const cookieOptions = {
    maxAge: 1000 * 60 * 15,
    httpOnly: false,
  };
  if (configService.get<string>('PRODUCTION') === 'true') {
    console.log('Production');
    // (cookieOptions as any) = {
    //   ...cookieOptions,
    //   domain: configService.get<string>('COOKIE_DOMAIN'),
    // };
  } else {
    console.log('Development');
  }

  app.use(
    session({
      secret: configService.get<string>('SESSION_SECRET'),
      saveUninitialized: false,
      resave: true,
      rolling: true,
      cookie: cookieOptions,
      store: redisStore,
    }),
  );
  app.enableCors({
    origin: configService.get<string>('CORS_ORIGIN').split(' '),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  });
  app.use(passport.initialize());
  app.use(passport.session());

  const config = new DocumentBuilder()
    .setTitle('RegiGrid API')
    .setDescription('RegiGrid API FYP')
    .setVersion('1.0')
    .addOAuth2({
      type: 'oauth2',
      name: 'google',
      flows: {
        implicit: {
          authorizationUrl: 'http://localhost:3000/api/auth/google/login',
          tokenUrl: 'http://localhost:3000/api/auth/google/redirect',
          scopes: { email: 'email', profile: 'profile' },
        },
      },
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      oauth2RedirectUrl: 'http://localhost:3000/api/auth/google/redirect',
      oauth: {
        clientId: configService.get<string>('GOOGLE_CLIENT_ID'),
        clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET'),
        scopes: ['email', 'profile'],
        appName: 'RegiGrid',
      },
    },
  });

  await app.listen(3000);
}
bootstrap();
