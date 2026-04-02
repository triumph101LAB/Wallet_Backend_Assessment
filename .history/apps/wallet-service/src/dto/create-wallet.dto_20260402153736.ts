import { IsUUID, IsNotEmpty } from 'class-validator';

export class CreateWallet_Dto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;
}