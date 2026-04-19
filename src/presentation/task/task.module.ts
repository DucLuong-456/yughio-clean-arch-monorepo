import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { DatabaseModule } from '../../infrastructure/database/database.module';
import { CreateTaskUseCase } from '../../application/task/use-cases/create-task.use-case';
import { UpdateTaskUseCase } from '../../application/task/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../application/task/use-cases/delete-task.use-case';
import { ToggleTaskStatusUseCase } from '../../application/task/use-cases/toggle-task-status.use-case';
import { GetTasksUseCase } from '../../application/task/use-cases/get-tasks.use-case';

const USE_CASES = [
  CreateTaskUseCase,
  UpdateTaskUseCase,
  DeleteTaskUseCase,
  ToggleTaskStatusUseCase,
  GetTasksUseCase,
];

@Module({
  imports: [DatabaseModule],
  controllers: [TaskController],
  providers: [...USE_CASES],
})
export class TaskModule {}
