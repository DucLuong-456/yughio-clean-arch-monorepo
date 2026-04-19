import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateTaskRequestDto {
  @ApiPropertyOptional({ example: 'Mua sắm hữu cơ' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  title?: string;

  @ApiPropertyOptional({ example: 'Sữa, trứng, phô mai' })
  @IsString()
  @IsOptional()
  description?: string;
}
