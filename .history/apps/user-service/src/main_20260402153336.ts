import { NestFactory } from '@nestjs/core';
import { UserServiceModule } from './user-service.module';
import { MicroserviceOptions,Transport } from '@nestjs/microservices';
import { Logger } from 'nestjs-pino';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    UserServiceModule,
    {
      transport:Transport.GRPC,
      options:{
        package:'user',
        protoPath:join(process.cwd(), 'packages/proto/user.proto'),
        url:'localhost:5001'
      }
    }
  )
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,       // strips unknown fields
    forbidNonWhitelisted: true, // throws error if unknown fields are sent
    transform: true,       // auto transforms plain objects into DTO instances
  }));

  app.useLogger(app.get(Logger))
  await app.listen();
  console.log('User Service is listening on Port 5001')
}
bootstrap();
