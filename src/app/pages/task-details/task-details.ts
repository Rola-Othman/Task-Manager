import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  router = inject(Router);
  route = inject(ActivatedRoute); //** Inject the ActivatedRoute service */
  taskId = signal<number | null>(null); //** Define a signal to hold the task id */
  taskService = inject(TaskService); //** Inject the TaskService */
  task = computed(() => {
    const id = this.taskId();
    if (!id) return undefined;
    return this.taskService.getTaskById(id);
  });
  //** to retrieve id once when the component is initialized (constructor) */
  constructor() {
    const id = this.route.snapshot.paramMap.get('id'); //** Get the 'id' parameter from the route */
    if (id) {
      this.taskId.set(Number(id)); //** Set the taskId signal with the retrieved id */
    }
  }
  deleteTask() {
    const id = this.taskId();
    if (id) {
      this.taskService.deleteTask(id);
      this.router.navigate(['/']);
    }
  }
}