import { Entity, Enum, PrimaryKey, Property } from '@mikro-orm/core';
import { TaskStatus } from '../../../domain/task/value-object/task-status.vo';

@Entity({ tableName: 'tasks' })
export class TaskOrmEntity {
  @PrimaryKey({ type: 'uuid' })
  id!: string;

  @Property({ length: 255 })
  title!: string;

  @Property({ nullable: true, type: 'text' })
  description?: string;

  @Enum(() => TaskStatus)
  status!: TaskStatus;

  @Property()
  createdAt!: Date;

  @Property({ onUpdate: () => new Date() })
  updatedAt!: Date;

  @Property({ nullable: true })
  deletedAt?: Date | null;
}
