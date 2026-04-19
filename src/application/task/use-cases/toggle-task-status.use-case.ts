import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../../../domain/task/entity/task.entity';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../../../domain/task/repository/task.repository.interface';

@Injectable()
export class ToggleTaskStatusUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(id: string): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new NotFoundException(`Task with id "${id}" not found`);

    task.toggleStatus();
    task.updatedAt = new Date();

    return this.taskRepository.save(task);
  }
}
