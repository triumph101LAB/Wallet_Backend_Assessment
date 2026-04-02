import { Module } from '@nestjs/common';
import { WalletController } from './wallet-service.controller';
import { WalletService } from './wallet-service.service';
import { PrismaServices } from './prisma.services';
import { join } from 'path';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp:{
        level:'info',
        transport:{
          target:'pino-pretty',
          options:{
            //colorize:true,
          }
        }
      }
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    ClientsModule.register([
      {
        name:'USER_SERVICE',
        transport:Transport.GRPC,
        options :{
          package:'user',
          protoPath: join(__dirname,'../../../packages/proto/user.proto'),
          url:'localhost:5001'
        }
      }
    ])
  ],
  controllers: [WalletController],
  providers: [WalletService,PrismaServices],
})
export class WalletServiceModule {}
