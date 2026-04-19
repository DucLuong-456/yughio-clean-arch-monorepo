import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Task } from '../../../domain/task/entity/task.entity';
import { TaskStatus } from '../../../domain/task/value-object/task-status.vo';

export class TaskResponseDto {
  @ApiProperty({ example: 'a1b2c3d4-...' })
  id: string;

  @ApiProperty({ example: 'Mua sắm đồ dùng' })
  title: string;

  @ApiPropertyOptional({ example: 'Sữa, trứng, bánh mì' })
  description?: string;

  @ApiProperty({ enum: TaskStatus, example: TaskStatus.PENDING })
  status: TaskStatus;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  static fromDomain(task: Task): TaskResponseDto {
    const dto = new TaskResponseDto();
    dto.id = task.id;
    dto.title = task.title;
    dto.description = task.description;
    dto.status = task.status;
    dto.createdAt = task.createdAt;
    dto.updatedAt = task.updatedAt;
    return dto;
  }
}
