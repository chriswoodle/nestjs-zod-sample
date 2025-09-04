import * as fs from 'fs';
import path from 'path';

import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';

import { validate } from  "jsonschema";

import { AppModule } from './app.module';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import { Logger } from '@nestjs/common';

async function bootstrap() {
    const logger = new Logger()
    logger.log(`Starting app...`)
    const app = await NestFactory.create<NestFastifyApplication>(
        AppModule,
        new FastifyAdapter({
        }),
        {
            logger,
        }
    );

    const document = cleanupOpenApiDoc(
        SwaggerModule.createDocument(app, new DocumentBuilder()
            .setOpenAPIVersion("3.0.0")
            .setTitle('NestJS Zod Sample API')
            .setLicense(
                'Apache 2.0',
                'https://www.apache.org/licenses/LICENSE-2.0.html',
            )
            .addBearerAuth()
            .build()),
        { version: "3.0" });


    SwaggerModule.setup('api-docs', app, document);
    SwaggerModule.setup('/', app, document);

    logger.log('Generating OpenAPI Spec...');
    const output = path.resolve(__filename, '../../docs/');
    fs.mkdirSync(output, { recursive: true });
    fs.writeFileSync(path.resolve(output, 'api-json.json'), JSON.stringify(document, null, 4));
    logger.log('Generating OpenAPI Spec complete.');

    await app.listen({
        port: 3000,
        host: '0.0.0.0',
    });
    logger.log(`App listening on port: 3000`);

    const SchemaUrl = "https://spec.openapis.org/oas/3.0/schema/2024-10-18";
    const schema = await fetch(SchemaUrl).then(res => res.json());
    const validateOpenApi = validate(JSON.parse(JSON.stringify(document)), schema);
    logger.log('OpenAPI Spec is valid:', validateOpenApi.valid);
    if (!validateOpenApi.valid) {
        logger.error('OpenAPI Spec is invalid:', validateOpenApi.errors);
    }
}
bootstrap();
