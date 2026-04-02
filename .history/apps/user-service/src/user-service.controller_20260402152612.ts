import { Controller } from '@nestjs/common';
import { UserService } from './user-service.service';
import {GrpcMethod} from '@nestjs/microservices'
import { status } from '@grpc/grpc-js';
import { RpcException } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';
import { GetUserDto } from './dto/get-user.dto';
@Controller()
export class UserController {
  constructor(private readonly userServiceService: UserService) {}

  @GrpcMethod('UserService', 'CreateUser')
  async createUser(data: {email:string, name:string}){
    const user  = await this.userServiceService.createUser(data)

    return { ...user,createdAt: user.createdAt.toISOString()}
  }
  @GrpcMethod('UserService', 'GetUserById')
  async getUserById(data:{id:string}){
    const user = await this.userServiceService.getUserById(data.id)
     if (!user) {
    throw new RpcException({
      code: status.NOT_FOUND,
      message: 'User not found',
    });
  }
    return {
      ...user, createdAt: user.createdAt.toISOString()
    }
  }


}
