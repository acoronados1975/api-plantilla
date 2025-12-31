import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as dotenv from 'dotenv';
import * as cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './exception/http-exception.filter';
// import { DataSource } from 'typeorm';
// import { CoordenadasSeeder } from './seeds/seed';

dotenv.config();


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );


  //Obtenemos datos del .env
  const ENV: any = global.ENV;

  //Ejecutar el seeder de ejemplo 
  // try {
  //   const dataSource = app.get(DataSource);
  //   await CoordenadasSeeder.run(dataSource);

  // } catch (error) {
  //   console.error('❌ Error al inicializar el seed de coordenadas:', error);
  // }


  //Configuración del Swagger
  const options = new DocumentBuilder()
    .setTitle('API base')
    .setDescription('Sistema')
    .setVersion('1.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' }, 'access-token')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);

  app.use(bodyParser.json({ limit: '50mb' }), cookieParser())

  //Agregada para admitir solicitudes del mismo dominio
  app.enableCors();

  app.setGlobalPrefix("api/v1");

  app.useGlobalFilters(new AllExceptionsFilter());

  console.log(
    `Ambiente ${ENV.API.ENVIRONMENT} levantado en puerto ${ENV.API.PORT} `
  );

  console.log(
    `POSTGRESQ ${ENV.POSTGRES.HOST} db ${ENV.POSTGRES.DB_NAME} `
  );

  await app.listen(ENV.API.PORT);
}
bootstrap();
