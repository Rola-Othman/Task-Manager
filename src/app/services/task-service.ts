import { computed, Injectable, signal } from '@angular/core';

//** تعريف انترفيس لتاسك */
export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  //** تعريف سيجنال للاحتفاظ بقائمة المهام */
  private tasksSignal = signal<Task[]>([
    {
      id: 1,
      title: 'Learn Angular Basics',
      description: 'Understand components, services, and routing',
      completed: true,
      createdAt: new Date('2026-01-01'),
    },
    {
      id: 2,
      title: 'Build a Project1',
      description: 'Create a task manager application',
      completed: false,
      createdAt: new Date('2025-12-23'),
    },
    {
      id: 3,
      title: 'Build a Project2',
      description: 'Create a user manager application',
      completed: false,
      createdAt: new Date('2025-12-23'),
    },
  ]);

  //** تعريف خاصية لقراءة قائمة المهام فقط */
  tasks = this.tasksSignal.asReadonly();
 
  completedTasks = computed(() => {
    return this.tasksSignal().filter((tasks) => tasks.completed);
  });
  
  activeTasks = computed(() => {
    return this.tasksSignal().filter((tasks) => !tasks.completed);
  });

  //** دالة للحصول على مهمة بناءً على المعرف */
  getTaskById(id: number) {
    return this.tasks().find(task => task.id === id) || null;
  }

  //** دالة لإضافة مهمة جديدة */
  addTask(title: string, description: string) {
    const task: Task = {
      id: this.tasks().length + 1,
      title,
      description,
      completed: false,
      createdAt: new Date(),
    };
    this.tasksSignal.update(tasks => [...tasks, task]); //** Update the tasks signal with the new task */
  }

  //** حذف مهمة بناءً على المعرف */
  deleteTask(id: number) {
    this.tasksSignal.update((tasks) => {
      return tasks.filter((task) => task.id !== id);
    });
  }

}
