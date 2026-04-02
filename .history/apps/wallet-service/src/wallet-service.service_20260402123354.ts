import {  Injectable,Inject,OnModuleInit } from '@nestjs/common';
import { PrismaServices } from 'apps/user-service/src/prisma.services';
import { RpcException } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

interface UserServiceGrpc{
  getUserById (data:{id:string}) :any;
}

@Injectable()
export class WalletService  implements OnModuleInit{
 
  constructor (private readonly prisma:PrismaServices,
     private userService :UserServiceGrpc,
    @Inject('USER_SERVICE') private readonly userClient:ClientGrpc
  ){}
   
  onModuleInit() {
    this.userService = this.userClient.getService<UserServiceGrpc>('UserService')
  }
  async createWallet(userId:string){

    const user = await firstValueFrom(
      this.userService.getUserById({id:userId})
    ).catch(() => {
      throw new RpcException({
        code:status.NOT_FOUND,
        message:'User not found'
      })
    })
    return this.prisma.wallet.create({
      data:{userId}
    })
  }

  async getWallet(userId:string){
    return this.prisma.wallet.findUnique({
      where:{userId}
    })
  }

  async creditWallet(userId:string, amount:number){
    return this.prisma.wallet.update({
      where:{userId},
      data:{balance:{increment:amount}}
    })
  }

  async debitWallet(userId:string, amount:number){
    return this.prisma.$transaction(async (tx) =>{
      const wallet = await tx.wallet.findUnique({where :{userId}});
      if (!wallet) throw new RpcException({
        code:status.NOT_FOUND,
        mesaage:"User Not found"
      })
      if(wallet.balance.toNumber() <amount) throw new  RpcException({
        code:status.FAILED_PRECONDITION,
        message:'Insufficient balance'
      })
        
      return tx.wallet.update({
        where:{userId},
        data:{balance:{decrement:amount}}
      })  
    })
  }

}
