import { Inject, Injectable } from '@nestjs/common';
import { Task } from '../../../domain/task/entity/task.entity';
import { TaskStatus } from '../../../domain/task/value-object/task-status.vo';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../../../domain/task/repository/task.repository.interface';
import { GetTasksDto } from '../dto/get-tasks-filter.dto';

@Injectable()
export class GetTasksUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(dto: GetTasksDto): Promise<Task[]> {
    const filterMap: Record<string, TaskStatus | undefined> = {
      COMPLETED: TaskStatus.COMPLETED,
      PENDING: TaskStatus.PENDING,
      ALL: undefined,
    };

    const filter = dto.filter ? filterMap[dto.filter] : undefined;
    return this.taskRepository.findAll(filter);
  }
}
