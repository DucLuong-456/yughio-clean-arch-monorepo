import { Task } from '../entity/task.entity';
import { TaskStatus } from '../value-object/task-status.vo';

export interface ITaskRepository {
  findAll(filter?: TaskStatus): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  save(task: Task): Promise<Task>;
  delete(id: string): Promise<void>;
}

/**
 * DI token – dùng Symbol để tránh xung đột tên.
 * Infrastructure sẽ bind implementation vào token này.
 */
export const TASK_REPOSITORY = Symbol('ITaskRepository');
