import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTaskRequestDto {
  @ApiProperty({ example: 'Mua sắm đồ dùng', description: 'Tiêu đề task' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiPropertyOptional({
    example: 'Sữa, trứng, bánh mì',
    description: 'Mô tả chi tiết (tuỳ chọn)',
  })
  @IsString()
  @IsOptional()
  description?: string;
}
