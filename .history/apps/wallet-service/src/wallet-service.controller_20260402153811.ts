import { Controller } from '@nestjs/common';
import { WalletService } from './wallet-service.service';
import { GrpcMethod } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { RpcException } from '@nestjs/microservices';
import { CreateWallet_GetWalletDto } from './dto/create-wallet.dto';
import { CreditDebitDto } from './dto/credit-debit-wallet.dto';
@Controller()
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @GrpcMethod('WalletService', 'CreateWallet')
  async createWallet(data:CreateWallet_GetWalletDto){
    const wallet = await this.walletService.createWallet (data.userId)

    return {
      ...wallet,
      balance: wallet.balance.toNumber(),
      createdAt:wallet.createdAt.toISOString()
    }
  }
  @GrpcMethod('WalletService','GetWallet')
  async getWallet(data:CreateWallet_GetWalletDto){
    const wallet = await this.walletService.getWallet(data.userId)
     if (!wallet) {
    throw new RpcException({
      code: status.NOT_FOUND,
      message: 'Wallet not found',
    });
  }
    return {
      ...wallet,
      balance:wallet.balance.toNumber(),
      createdAt:wallet.createdAt.toISOString()
    }
  }
  @GrpcMethod('WalletService', 'CreditWallet')
  async creditWallet(data: CreditDebitDto) {
    const wallet = await this.walletService.creditWallet(data.userId, data.amount);
    return {
      ...wallet,
      balance: wallet.balance.toNumber(),
      createdAt: wallet.createdAt.toISOString(),
    };
  }

  @GrpcMethod('WalletService', 'DebitWallet')
  async debitWallet(data: CreditDebitDto) {
    const wallet = await this.walletService.debitWallet(data.userId, data.amount);
    return {
      ...wallet,
      balance: wallet.balance.toNumber(),
      createdAt: wallet.createdAt.toISOString(),
    };
  }

}
