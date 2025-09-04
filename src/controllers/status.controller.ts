import { Controller, Get, Logger } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { StatusResponseDto } from '../dto/status.dto';
import { ZodResponse } from 'nestjs-zod';

@ApiTags('status')
@Controller('status')
export class StatusController {
    private readonly logger = new Logger(StatusController.name);
    constructor(
    ) { }

    @Get()
    @ApiOperation({ summary: 'Check server status' })
    @ZodResponse({
        type: StatusResponseDto,
        description: 'Server status response.',
    })
    async status() {
        this.logger.log('status');
        return {
            message: 'Server is up.',
        };
    }
}