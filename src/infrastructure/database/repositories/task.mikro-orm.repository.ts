import { EntityManager, FilterQuery } from '@mikro-orm/core';
import { Injectable } from '@nestjs/common';
import { Task } from '../../../domain/task/entity/task.entity';
import { TaskStatus } from '../../../domain/task/value-object/task-status.vo';
import { ITaskRepository } from '../../../domain/task/repository/task.repository.interface';
import { TaskOrmEntity } from '../entities/task.orm-entity';

@Injectable()
export class TaskMikroOrmRepository implements ITaskRepository {
  constructor(private readonly em: EntityManager) {}

  // ── Mappers ─────────────────────────────────────────────────────────────────

  private toDomain(orm: TaskOrmEntity): Task {
    return new Task(
      orm.id,
      orm.title,
      orm.status,
      orm.createdAt,
      orm.updatedAt,
      orm.description,
      orm.deletedAt,
    );
  }

  // ── ITaskRepository ──────────────────────────────────────────────────────────

  async findAll(filter?: TaskStatus): Promise<Task[]> {
    const where: FilterQuery<TaskOrmEntity> = { deletedAt: null };
    if (filter) where.status = filter;

    const orms = await this.em.find(TaskOrmEntity, where, {
      orderBy: { createdAt: 'DESC' },
    });
    return orms.map((o) => this.toDomain(o));
  }

  async findById(id: string): Promise<Task | null> {
    const orm = await this.em.findOne(TaskOrmEntity, { id, deletedAt: null });
    return orm ? this.toDomain(orm) : null;
  }

  async save(task: Task): Promise<Task> {
    const existing = await this.em.findOne(TaskOrmEntity, { id: task.id });

    if (existing) {
      existing.title = task.title;
      existing.description = task.description;
      existing.status = task.status;
      existing.updatedAt = task.updatedAt ?? new Date();
      existing.deletedAt = task.deletedAt ?? null;
      await this.em.flush();
      return this.toDomain(existing);
    }

    const orm = this.em.create(TaskOrmEntity, {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      deletedAt: task.deletedAt ?? null,
    });
    await this.em.persistAndFlush(orm);
    return this.toDomain(orm);
  }

  async delete(id: string): Promise<void> {
    const orm = await this.em.findOne(TaskOrmEntity, { id, deletedAt: null });
    if (orm) {
      orm.deletedAt = new Date();
      await this.em.flush();
    }
  }
}
