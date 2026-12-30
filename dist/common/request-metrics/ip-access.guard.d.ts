import { CanActivate, ExecutionContext, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
export declare class IpAccessGuard implements CanActivate, OnModuleInit, OnModuleDestroy {
    private readonly service;
    private config;
    private loaded;
    private timer?;
    private readonly buckets;
    constructor(service: string);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private enabled;
    private securityUrl;
    private refresh;
    private getJson;
    private cleanup;
    canActivate(context: ExecutionContext): Promise<boolean>;
}
