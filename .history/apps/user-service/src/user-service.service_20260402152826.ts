import { Injectable,Inject } from '@nestjs/common';
import { PrismaServices } from 'apps/user-service/src/prisma.services';
import { Observable } from 'rxjs';
import { firstValueFrom } from 'rxjs';
import { ClientGrpc } from '@nestjs/microservices';
import { OnModuleInit } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { GetUserDto } from './dto/get-user.dto';
interface WalletServiceGrpc {
  createWallet(data: { userId: string }): Observable<any>;
}
@Injectable()
export class UserService implements OnModuleInit {
   private walletService!: WalletServiceGrpc;

  constructor (private readonly prisma:PrismaServices,
    @Inject('WALLET_SERVICE') private readonly walletClient: ClientGrpc,
  ){}
  onModuleInit() {
    this.walletService = this.walletClient.getService<WalletServiceGrpc>('WalletService');
  }
 async createUser(data: CreateUserDto) {
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
      },
    });    // Automatically create wallet for the new user
    await firstValueFrom(
      this.walletService.createWallet({ userId: user.id })
    );
    return user;
  }

  async getUserById(id:GetUserDto){
    return this.prisma.user.findUnique({
      where:{id},
    })
  }
}

