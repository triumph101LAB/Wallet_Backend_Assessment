import { Injectable,Inject } from '@nestjs/common';
import { PrismaServices } from 'apps/user-service/src/prisma.services';
import { Observable } from 'rxjs';
import { firstValueFrom } from 'rxjs';
import { ClientGrpc } from '@nestjs/microservices';
import { OnModuleInit } from '@nestjs/common';
interface WalletServiceGrpc {
  createWallet(data: { userId: string }): Observable<any>;
}
@Injectable()
export class UserService implements OnModuleInit {
   private walletService!: WalletServiceGrpc;

  constructor (private readonly prisma:PrismaServices,
    @Inject('WALLET_SERVICE') private readonly walletClient: ClientGrpc,
  ){}
  OnModuleInit() {
    this.walletService = this.walletClient.getService<WalletServiceGrpc>('WalletService');
  }
  async createUser(data:{email:string; name:string}){
    return this.prisma.user.create({
      data:{
        email:data.email,
        name:data.name
      }
    })
  }
  async getUserById(id:string){
    return this.prisma.user.findUnique({
      where:{id},
    })
  }
}

