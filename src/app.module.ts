import { Module } from '@nestjs/common';

import { APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ZodSerializerInterceptor, ZodValidationPipe } from 'nestjs-zod';

import { StatusController } from './controllers/status.controller';
import { TodoService } from './services/todo.service';
import { TodoController } from './controllers/todo.controller';

@Module({
    imports: [
    ],
    controllers: [
        StatusController,
        TodoController,
    ],
    providers: [
        {
            provide: APP_PIPE,
            useClass: ZodValidationPipe,
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: ZodSerializerInterceptor,
        },
        TodoService,
    ],
})
export class AppModule { }
