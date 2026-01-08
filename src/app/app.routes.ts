import { Routes } from '@angular/router';
import { TaskList } from './pages/task-list/task-list';
import { TaskForm } from './pages/task-form/task-form';
import { TaskDetails } from './pages/task-details/task-details';

//** تعريف المسارات  */
export const routes: Routes = [
    {
        //** لعرض قائمة المهام */
        path: "",
        component: TaskList
    },
    {
        //** لعرض نموذج إضافة مهمة */
        path: "add-task",
        component: TaskForm
    },
    {
        //** لعرض تفاصيل مهمة معينة بناءً على معرفها */
        path: "task/:id",
        component: TaskDetails
    },

];
