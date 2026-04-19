import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';

export enum TaskFilterQuery {
  ALL = 'ALL',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
}

export class GetTasksQueryDto {
  @ApiPropertyOptional({
    enum: TaskFilterQuery,
    default: TaskFilterQuery.ALL,
    description: 'Lọc theo trạng thái',
  })
  @IsEnum(TaskFilterQuery)
  @IsOptional()
  filter?: TaskFilterQuery = TaskFilterQuery.ALL;
}
