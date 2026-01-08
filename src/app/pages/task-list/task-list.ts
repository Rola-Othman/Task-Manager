import { Component, computed, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { RouterLink } from '@angular/router';
import { TaskFilter } from '../../types/Task-filter.type';
import { TASK_FILTER } from '../../constants/task-filter.constants';

@Component({
  selector: 'app-task-list',
  imports: [RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  /** انشاء قائمة الفلاتر */
  /* key = "All"
   key[0] = "A"
    key.slice(1).toLowerCase() = "ll"
  */
  filters = Object.entries(TASK_FILTER).map(([key, value]) => ({
    label: key[0] + key.slice(1).toLowerCase(), // يحول ALL -> All
    value: value as TaskFilter,
  }));

  taskService = inject(TaskService);


  // taskFilterValue = signal<'all' | 'completed' | 'active'>('all');
  taskFilterValue = signal<TaskFilter>(TASK_FILTER.ALL); //** تعريف signal لتحديد نوع الفلتر */
  readonly TASK_FILTER = TASK_FILTER;
  filteredTasks = computed(() => {
    switch (this.taskFilterValue()) {
      case TASK_FILTER.ALL: {
        return this.taskService.tasks();
      }
      case TASK_FILTER.COMPLETED: {
        return this.taskService.completedTasks();
      }
      case TASK_FILTER.ACTIVE: {
        return this.taskService.activeTasks();
      }
      default: {
        return this.taskService.tasks();
      }
    }
  }); // ** تعريف خاصية محسوبة لفلترة المهام بناءً على الفلتر المحدد */
  //  'all' | 'completed' | 'active'
  setFilter(filter: TaskFilter) { //** تعريف دالة لتحديد الفلتر */
    this.taskFilterValue.set(filter);
  }

  deleteTask(id: number) { //** تعريف دالة لحذف مهمة */
    this.taskService.deleteTask(id);
  }
}
