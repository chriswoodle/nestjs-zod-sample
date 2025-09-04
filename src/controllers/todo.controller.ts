

import { Body, Controller, Delete, Get, Logger, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ZodResponse } from 'nestjs-zod';
import { CreateTodoDto, DeleteTodoDto, TodoDto, TodoListDto, UpdateTodoDto } from '../dto/todo.dto';
import { TodoService } from '../services/todo.service';

@ApiTags('todo')
@Controller('todo')
export class TodoController {
    private readonly logger = new Logger(TodoController.name);
    constructor(
        private readonly todoService: TodoService,
    ) { }

    @Get()
    @ApiOperation({ summary: 'Get all todos' })
    @ZodResponse({
        type: TodoListDto,
        description: 'Todo list response.',
    })
    async todos() {
        this.logger.log('todos');
        return {
            todos: this.todoService.getTodos(),
        };
    }

    @Post()
    @ApiOperation({ summary: 'Create a todo' })
    @ZodResponse({
        type: TodoDto,
        description: 'Todo response.',
    })
    async createTodo(@Body() todo: CreateTodoDto) {
        this.logger.log('createTodo');
        return this.todoService.createTodo(todo);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a todo' })
    @ApiResponse({
        status: 404,
        description: 'Todo not found.',
    })
    @ZodResponse({
        type: TodoDto,
        description: 'Todo response.',
    })
    async getTodo(@Param('id') id: string) {
        this.logger.log('getTodo');
        const todo = this.todoService.getTodo(id);
        if (!todo) {
            throw new NotFoundException('Todo not found');
        }
        return todo;
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a todo' })
    @ZodResponse({
        type: TodoDto,
        description: 'Todo response.',
    })
    async updateTodo(@Param('id') id: string, @Body() todo: UpdateTodoDto) {
        this.logger.log('updateTodo');
        const updatedTodo = this.todoService.updateTodo(id, todo);
        if (!updatedTodo) {
            throw new NotFoundException('Todo not found');
        }
        return updatedTodo;
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a todo' })
    @ZodResponse({
        type: DeleteTodoDto,
        description: 'Todo response.',
    })
    async deleteTodo(@Param('id') id: string) {
        this.logger.log('deleteTodo');
        this.todoService.deleteTodo(id);
        return {
            message: 'Deleted.',
        } as const;
    }
}