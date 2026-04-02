import { IsUUID, IsNotEmpty } from 'class-validator';

export class CreateWallet_GetDto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;
}