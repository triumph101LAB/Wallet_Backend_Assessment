import { IsUUID, IsNotEmpty } from 'class-validator';

export class CreateWallet_GetWalletDto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;
}