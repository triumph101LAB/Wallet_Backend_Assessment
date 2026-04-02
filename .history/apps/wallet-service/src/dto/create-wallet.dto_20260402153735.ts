import { IsUUID, IsNotEmpty } from 'class-validator';

export class CreateWallet-Dto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;
}