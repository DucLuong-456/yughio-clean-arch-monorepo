import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { TaskOrmEntity } from './entities/task.orm-entity';
import { TaskMikroOrmRepository } from './repositories/task.mikro-orm.repository';
import { TASK_REPOSITORY } from '../../domain/task/repository/task.repository.interface';

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        driver: PostgreSqlDriver,
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        dbName: config.get<string>('DB_NAME', 'todo_db'),
        user: config.get<string>('DB_USER', 'todo_user'),
        password: config.get<string>('DB_PASSWORD', 'todo_pass'),
        entities: [TaskOrmEntity],
        migrations: {
          path: './migrations',
          glob: '!(*.d).{js,ts}',
        },
        debug: config.get<string>('NODE_ENV') !== 'production',
      }),
    }),
  ],
  providers: [
    TaskMikroOrmRepository,
    {
      provide: TASK_REPOSITORY,
      useClass: TaskMikroOrmRepository,
    },
  ],
  exports: [TASK_REPOSITORY],
})
export class DatabaseModule {}
