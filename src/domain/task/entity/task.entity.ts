import { TaskStatus } from '../value-object/task-status.vo';

/**
 * Pure domain entity – không phụ thuộc vào bất kỳ framework hay ORM nào.
 */
export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public status: TaskStatus,
    public createdAt: Date,
    public updatedAt: Date,
    public description?: string,
    public deletedAt?: Date | null,
  ) {}

  complete(): void {
    this.status = TaskStatus.COMPLETED;
  }

  reopen(): void {
    this.status = TaskStatus.PENDING;
  }

  toggleStatus(): void {
    if (this.status === TaskStatus.COMPLETED) {
      this.reopen();
    } else {
      this.complete();
    }
  }

  softDelete(): void {
    this.deletedAt = new Date();
  }
}
