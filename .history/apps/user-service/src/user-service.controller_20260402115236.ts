import { Controller } from '@nestjs/common';
import { UserService } from './user-service.service';
import {GrpcMethod} from '@nestjs/microservices'
@Controller()
export class UserController {
  constructor(private readonly userServiceService: UserService) {}

  @GrpcMethod('UserServiceService', 'CreateUser')
  async createUser(data: {email:string, name:string}){
    const user  = await this.createUser(data)

    return { ...user,createdAt: user.createdAt.toISOString()}
  }
  @GrpcMethod('UserServiceService', 'GetUserById')
  async getUserById(data:{id:string}){
    const user = await this.userServiceService.getUserById(data.id)
    if (!user) throw new 
    return {
      ...user, createdAt: user.createdAt.toISOString()
    }
  }


}
