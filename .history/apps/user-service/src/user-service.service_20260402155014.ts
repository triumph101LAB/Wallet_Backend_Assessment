import { Injectable,Inject,Logger } from '@nestjs/common';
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
   private readonly logger = new Logger(UserService.name);
   private walletService!: WalletServiceGrpc;

  constructor (private readonly prisma:PrismaServices,
    @Inject('WALLET_SERVICE') private readonly walletClient: ClientGrpc,
  ){}
  onModuleInit() {
    this.walletService = this.walletClient.getService<WalletServiceGrpc>('WalletService');
  }
 async createUser(data: { email: string; name: string }) {
  this.logger.log(`Creating user with email: ${data.email}`)
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
      },
    });    // Automatically create wallet for the new user
    await firstValueFrom(
      this.walletService.createWallet({ userId: user.id })
    );
    this.logger.log(`User Created successfully with the Id ${user.id}`)
    return user;
  }

  async getUserById(id:string){
    this.logger.log(`Fetching user with id ${id}`)
        const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) this.logger.warn(`User not found with id: ${id}`);
    return this.prisma.user.findUnique({
      where:{id},
    })
  }
}

