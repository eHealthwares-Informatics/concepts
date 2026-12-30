import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { type RequestMetricEvent } from './metrics.types';
export declare class MetricsReporter implements OnModuleInit, OnModuleDestroy {
    private readonly service;
    private readonly logger;
    private readonly buffer;
    private timer?;
    constructor(service: string);
    onModuleInit(): void;
    onModuleDestroy(): void;
    enqueue(event: RequestMetricEvent): void;
    private enabled;
    private sampleRate;
    maybeSample(): boolean;
    flush(): void;
    private collectorUrl;
    private postJson;
}
