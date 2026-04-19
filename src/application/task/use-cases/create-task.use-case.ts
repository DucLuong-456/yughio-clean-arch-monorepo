import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Task } from '../../../domain/task/entity/task.entity';
import { TaskStatus } from '../../../domain/task/value-object/task-status.vo';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../../../domain/task/repository/task.repository.interface';
import { CreateTaskDto } from '../dto/create-task.dto';

@Injectable()
export class CreateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(dto: CreateTaskDto): Promise<Task> {
    const now = new Date();
    const task = new Task(
      uuid(),
      dto.title,
      TaskStatus.PENDING,
      now,
      now,
      dto.description,
      null,
    );
    return this.taskRepository.save(task);
  }
}
