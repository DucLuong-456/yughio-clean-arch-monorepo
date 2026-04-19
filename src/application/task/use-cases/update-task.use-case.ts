import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../../../domain/task/entity/task.entity';
import {
  ITaskRepository,
  TASK_REPOSITORY,
} from '../../../domain/task/repository/task.repository.interface';
import { UpdateTaskDto } from '../dto/update-task.dto';

@Injectable()
export class UpdateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(id: string, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new NotFoundException(`Task with id "${id}" not found`);

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    task.updatedAt = new Date();

    return this.taskRepository.save(task);
  }
}
