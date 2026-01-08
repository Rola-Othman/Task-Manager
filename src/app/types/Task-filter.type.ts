
import { TASK_FILTER } from "../constants/task-filter.constants";
// export type TaskFilter = 'all' | 'completed' | 'active';

export type TaskFilter = typeof TASK_FILTER[keyof typeof TASK_FILTER];