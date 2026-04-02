import { Module } from '@nestjs/common';
import { UserController } from './user-service.controller';
import { UserService } from './user-service.service';
import { PrismaServices } from 'apps/user-service/src/prisma.services';
@Module({
  imports: [],
  controllers: [UserController],
  providers: [UserService,PrismaServices],
})
export class UserServiceModule {}
