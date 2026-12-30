import { DynamicModule } from '@nestjs/common';
export declare class RequestMetricsModule {
    static forRoot(service: string, options?: {
        ipGuard?: boolean;
    }): DynamicModule;
}
