// Task 7: todo-list
// Keep a list and all the work with it in one place.
//
// - TodoList has a private array todos and a private number nextId that starts at 1.
// - add(title) adds a todo with done false. toggle(id) changes done to the opposite.
// - The getter remaining counts todos that are not done. all() returns the array.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1
// [x] Learn classes
// [ ] Do homework

import { th } from "motion/react-m";

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

// Write the class TodoList here.
class TodoList {
  private todos: Todo[] = [];
  private nextId: number = 1;
  add(title: string) {
    this.todos.push({
      id: this.nextId,
      title: title,
      done: false
    });

    this.nextId++;
  }

  toggle(id: number) {
    const todo = this.todos.find((item) => item.id === id);

    if (todo) {
      todo.done = !todo.done;
    }
  }

  get remaining() {
    return this.todos.filter((todo) => !todo.done).length;
  }

  all() {
    return this.todos;
  }
}

const list = new TodoList();
list.add("Learn classes");
list.add("Do homework");
list.toggle(1);

console.log(list.remaining);
list.all().forEach((todo) => console.log((todo.done ? "[x] " : "[ ] ") + todo.title));
