import { defineConfig } from '@mikro-orm/postgresql';
import { TaskOrmEntity } from './entities/task.orm-entity';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  host: process.env.DB_HOST ?? 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  dbName: process.env.DB_NAME ?? 'todo_db',
  user: process.env.DB_USER ?? 'todo_user',
  password: process.env.DB_PASSWORD ?? 'todo_pass',
  entities: [TaskOrmEntity],
  migrations: {
    path: './migrations',
    glob: '!(*.d).{js,ts}',
  },
  debug: process.env.NODE_ENV !== 'production',
});
