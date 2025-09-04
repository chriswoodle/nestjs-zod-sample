import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const StatusResponseSchema = z.object({
    message: z.string(),
});

export class StatusResponseDto extends createZodDto(StatusResponseSchema) { } 