export type TaskFilter = 'ALL' | 'PENDING' | 'COMPLETED';

export interface GetTasksDto {
  filter?: TaskFilter;
}
