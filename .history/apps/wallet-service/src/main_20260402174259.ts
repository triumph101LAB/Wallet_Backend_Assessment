import { NestFactory } from '@nestjs/core';
import { WalletServiceModule } from './wallet-service.module';
import { MicroserviceOptions,Transport } from '@nestjs/microservices';
import { Logger } from 'nestjs-pino';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    WalletServiceModule,
    {
      transport:Transport.GRPC,
      options:{
        package:'wallet',
        protoPath:join(process.cwd(), 'packages/proto/wallet.proto'),
        url:'localhost:5002'
      }
    }
  );
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,       
      forbidNonWhitelisted: true, 
      transform: true,       
    }));
 // app.useLogger(app.get(Logger))
  await app.listen();
  console.log('Wallet Service is listening on port 5002')
}
bootstrap();
