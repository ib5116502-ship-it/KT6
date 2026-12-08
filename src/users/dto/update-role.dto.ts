import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { UserRole } from '../role.enum';

export class UpdateRoleDto {
  @ApiProperty({ enum: UserRole, example: UserRole.VET }) // <-- Заменили Host на VET
  @IsEnum(UserRole)
  role: UserRole;
}