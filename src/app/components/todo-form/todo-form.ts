import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {
   task: string = "";

  constructor(private todoService: TodoService) {}

  addTask() {
    if (this.task.trim() !== "") {
      this.todoService.addTodo(this.task);
      this.task = "";
    }
  }

}
