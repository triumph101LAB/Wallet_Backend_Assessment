import { IsUUID, IsNotEmpty } from 'class-validator';

export class CreateWallet_GDto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;
}