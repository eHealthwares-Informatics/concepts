"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
const LOG_LEVELS = {
    error: ['error', 'fatal'],
    warn: ['error', 'fatal', 'warn'],
    log: ['error', 'fatal', 'warn', 'log'],
    info: ['error', 'fatal', 'warn', 'log'],
    debug: ['error', 'fatal', 'warn', 'log', 'debug'],
    verbose: ['error', 'fatal', 'warn', 'log', 'debug', 'verbose'],
    silent: [],
};
function resolveLoggerLevels(value) {
    return LOG_LEVELS[(value ?? 'log').toLowerCase()] ?? LOG_LEVELS.log;
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { logger: resolveLoggerLevels(process.env.LOG_LEVEL) });
    app.enableCors();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: false,
        forbidUnknownValues: false,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Healthcare Concepts API')
        .setDescription('Facility Registry, Reference Data & FHIR R4 API. ' +
        'Provides REST endpoints for querying healthcare facilities by code, ward, LGA, ' +
        'facility type, and facility level, plus FHIR Location search and read endpoints. ' +
        'Includes a comprehensive concept/terminology service (LOINC, SNOMED, ICD-10, etc.).')
        .setVersion('1.0')
        .setExternalDoc('API Explorer', '/explorer')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('docs', app, document);
    const port = Number(process.env.PORT || 3011);
    await app.listen(port);
    console.log(`Healthcare Concepts service listening on port ${port}`);
    console.log(`Swagger docs: http://localhost:${port}/api/docs`);
    console.log(`API Explorer: http://localhost:${port}/api/explorer`);
}
bootstrap();
//# sourceMappingURL=main.js.map