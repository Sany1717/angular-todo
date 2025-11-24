import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

   constructor(public todoService: TodoService) {}

  deleteItem(i: number) {
    this.todoService.deleteTodo(i);
  }
}
