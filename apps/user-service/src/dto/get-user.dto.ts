import { IsUUID, IsNotEmpty } from 'class-validator';

export class GetUserDto {
  @IsUUID()
  @IsNotEmpty()
  id!: string;
}