import { IsUUID, IsNotEmpty, IsPositive, IsNumber } from 'class-validator';

export class CreditDebitDto {
  @IsUUID()
  @IsNotEmpty()
  userId!: string;

  @IsNumber()
  @IsPositive()
  amount!: number;
}