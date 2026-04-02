import { Module } from '@nestjs/common';
import { WalletController } from './wallet-service.controller';
import { WalletService } from './wallet-service.service';
import { PrismaServices } from './prisma.services';
import { join } from 'path';
import { ClientsModule, Transport } from '@nestjs/microservices';
@Module({
  imports: [
    ClientsModule.register([
      {
        name:'USER_SERVICE',
        transport:Transport.GRPC,
        options :{
          package:'user',
          protoPath: join(process.cwd(), 'packages/proto/packages/wallet.proto'),
          url:'localhost:5001'
        }
      }
    ])
  ],
  controllers: [WalletController],
  providers: [WalletService,PrismaServices],
})
export class WalletServiceModule {}
