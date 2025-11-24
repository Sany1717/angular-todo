import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todos: string[] = [];

  addTodo(task: string) {
    this.todos.push(task);
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

  getTodos() {
    return this.todos;
  }
}
