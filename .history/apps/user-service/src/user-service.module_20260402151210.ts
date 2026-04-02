import { Module } from '@nestjs/common';
import { UserController } from './user-service.controller';
import { UserService } from './user-service.service';
import { PrismaServices } from 'apps/user-service/src/prisma.services';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule,Transport  } from '@nestjs/microservices';
import { join } from 'node:path';
import { LoggerModule } from 'nestjs-pino';
@Module({
 imports: [
    LoggerModule.forRoot({
      pinoHttp:{
        transport:{
          target:'pino-pretty'
        }
      }
    }),
    ConfigModule.forRoot({ isGlobal: true }),
      ClientsModule.register([
      {
        name: 'WALLET_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'wallet',
          protoPath: join(process.cwd(), 'packages/proto/wallet.proto'),
          url: 'localhost:5002',
        },
      },
    ]),
  ],
  controllers: [UserController],
  providers: [UserService,PrismaServices],
})
export class UserServiceModule {}
