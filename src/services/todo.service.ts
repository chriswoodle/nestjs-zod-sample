import { v4 as uuidv4 } from 'uuid';
import { Todo } from '../models/todo';

export class TodoService {
    private todos: Todo[] = [];

    getTodos() {
        return this.todos;
    }

    getTodo(id: string) {
        return this.todos.find(t => t.id === id);
    }

    createTodo(todo: Omit<Todo, 'id'>) {
        const newTodo = { ...todo, id: uuidv4() };
        this.todos.push(newTodo);
        return newTodo;
    }

    updateTodo(id: string, update: Partial<Todo>) {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) {
            return undefined;
        }
        const updatedTodo = { ...todo, ...update };
        this.todos = this.todos.map(t => t.id === id ? updatedTodo : t);
        return updatedTodo;
    }

    deleteTodo(id: string) {
        this.todos = this.todos.filter(t => t.id !== id);
    }
}