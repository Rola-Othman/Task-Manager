import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  private fb = inject(FormBuilder); //** Inject FormBuilder */
  //** تعريف الفورم جروب للنموذج */
  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', [Validators.required]],
  });
  private router = inject(Router);
  private taskService = inject(TaskService);

  //* Submit form data to the task service */
  onSubmit() {
    if (this.taskForm.valid) { //** check if form is valid */
      const { title, description } = this.taskForm.value;
      if (title && description) {
        this.taskService.addTask(title, description);
        this.taskForm.reset();
        this.router.navigate(['/']);
      }
    }
  }
}
