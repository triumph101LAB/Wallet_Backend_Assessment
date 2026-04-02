import { Module } from '@nestjs/common';
import { UserController } from './user-service.controller';
import { UserService } from './user-service.service';
import { PrismaServices } from 'apps/user-service/src/prisma.services';
import { ConfigModule } from '@nestjs/config';
@Module({
 imports: [
    ConfigModule.forRoot({ isGlobal: true }),
     // ← add this
  ],
  controllers: [UserController],
  providers: [UserService,PrismaServices],
})
export class UserServiceModule {}
