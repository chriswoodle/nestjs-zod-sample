import z from "zod";
import { createZodDto } from "nestjs-zod";
import { todoSchema } from "../models/todo";

export class TodoDto extends createZodDto(todoSchema) { }

export const todoListSchema = z.object({
    todos: z.array(todoSchema),
});

export class TodoListDto extends createZodDto(todoListSchema) { }

export const createTodoSchema = todoSchema.omit({ id: true });

export class CreateTodoDto extends createZodDto(createTodoSchema) { }

export const updateTodoSchema = todoSchema.omit({ id: true }).partial();

export class UpdateTodoDto extends createZodDto(updateTodoSchema) { }

export const deleteTodoSchema = z.object({
    // message: z.string(),
    message: z.literal('Deleted.'),
});

export class DeleteTodoDto extends createZodDto(deleteTodoSchema) { }
