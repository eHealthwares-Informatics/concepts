import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { MetricsReporter } from './metrics.reporter';
export declare class MetricsInterceptor implements NestInterceptor {
    private readonly reporter;
    constructor(reporter: MetricsReporter);
    intercept(context: ExecutionContext, next: CallHandler): Observable<unknown>;
}
