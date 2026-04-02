import { Controller } from '@nestjs/common';
import { WalletService } from './wallet-service.service';
import { GrpcMethod } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';,
import { RpcException } from '@nestjs/microservices';
@Controller()
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @GrpcMethod('WalletService', 'CreateWallet')
  async createWallet(data:{userId:string}){
    const wallet = await this.walletService.createWallet (data.userId)

    return {
      ...wallet,
      balance: wallet.balance.toNumber(),
      createdAt:wallet.createdAt.toISOString()
    }
  }
  @GrpcMethod('WalletService','GetWallet')
  async getWallet(data:{userId:string}){
    const wallet = await this.walletService.getWallet(data.userId)
    const user = await this.userServiceService.getUserById(data.id)
         if (!user) {
        throw new RpcException({
          code: status.NOT_FOUND,
          message: 'User not found',
        });
    return {
      ...wallet,
      balance:wallet.balance.toNumber(),
      createdAt:wallet.createdAt.toISOString()
    }
  }
  @GrpcMethod('WalletService', 'CreditWallet')
  async creditWallet(data: { userId: string; amount: number }) {
    const wallet = await this.walletService.creditWallet(data.userId, data.amount);
    return {
      ...wallet,
      balance: wallet.balance.toNumber(),
      createdAt: wallet.createdAt.toISOString(),
    };
  }

  @GrpcMethod('WalletService', 'DebitWallet')
  async debitWallet(data: { userId: string; amount: number }) {
    const wallet = await this.walletService.debitWallet(data.userId, data.amount);
    return {
      ...wallet,
      balance: wallet.balance.toNumber(),
      createdAt: wallet.createdAt.toISOString(),
    };
  }

}
