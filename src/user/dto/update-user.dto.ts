import { IsOptional, MinLength } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @MinLength(6)
  password?: string;

  @IsOptional()
  name?: string;
}
