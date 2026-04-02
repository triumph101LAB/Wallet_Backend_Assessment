import { NestFactory } from '@nestjs/core';
import { WalletServiceModule } from './wallet-service.module';
import { MicroserviceOptions,Transport } from '@nestjs/microservices';
import { join } from 'path';
async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    WalletServiceModule,
    {
      transport:Transport.GRPC,
      options:{
        package:'wallet',
        protoPath:join(__dirname,'../../../packages/proto/wallet.pronto'),
        url:'localhost:5002'
      }
    }
  );
  await app.listen();
  console.log('Wallet Service is listening on port 5002')
}
bootstrap();
