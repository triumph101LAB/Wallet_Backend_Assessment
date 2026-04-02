import { Injectable,Inject,OnModuleInit,Logger } from '@nestjs/common';
import { PrismaServices } from './prisma.services';
import { RpcException } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { UserService } from 'apps/user-service/src/user-service.service';

interface UserServiceGrpc{
  getUserById (data:{id:string}) :any;
}

@Injectable()
export class WalletService  implements OnModuleInit{
  private readonly logger = new Logger(UserService.name)
 private userService! :UserServiceGrpc
  constructor (private readonly prisma:PrismaServices,
     
    @Inject('USER_SERVICE') private readonly userClient:ClientGrpc
  ){}
   
  onModuleInit() {
    this.userService = this.userClient.getService<UserServiceGrpc>('UserService')
  }
  async createWallet(userId:string){
      this.logger.log(`The wallet of user ${userId} is being created`)
    const user = await firstValueFrom(
      this.userService.getUserById({id:userId})
    ).catch(() => {
      throw new RpcException({
        code:status.NOT_FOUND,
        message:'User not found'
      })
    })
    this.logger.log('Wallet created successfully')
    return this.prisma.wallet.create({
      data:{userId}
    })
  }

  async getWallet(userId:string){
    this.logger.log(`User's wallet returned`)
    return this.prisma.wallet.findUnique({
      where:{userId}
    })
  }

  async creditWallet(userId:string, amount:number){
    this.logger.log(`Crediting waller for user ${userId} with amount:${amount}`)
    const wallet = await this.prisma.wallet.update({
      where:{userId},
      data:{balance:{increment:amount}}
    })

    this.logger.log(`Wallet has been credited Successfully. New Balance : ${wallet.balance}`)
    return wallet
  }

  async debitWallet(userId:string, amount:number){
    this.logger.log(`Debiting wallet for user: ${userId} with amount ${amount}`)
    return this.prisma.$transaction(async (tx) =>{
      const wallet = await tx.wallet.findUnique({where :{userId}});
     
      if (!wallet) {
        this.logger.warn(`Wallet not found for user: ${userId}`)
        throw new RpcException({
        code:status.NOT_FOUND,
        mesaage:"Wallet Not found"
      })
      } 
      if(wallet.balance.toNumber() <amount){
        this.logger.warn(`Insufficient balance for user: ${userId}. Balance: ${wallet.balance}`) 
         throw new  RpcException({
        code:status.FAILED_PRECONDITION,
        message:'Insufficient balance'
      })
      } 
        this.logger.log(`${amount} has been debited from this user's wallet. Balance: ${wallet.balance}`)
      return tx.wallet.update({
        where:{userId},
        data:{balance:{decrement:amount}}

      })  
    })
  }

}
