"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const metrics_reporter_1 = require("./metrics.reporter");
const SKIP_PATHS = [
    '/health',
    '/metrics',
    '/api/metrics/ingest',
    '/favicon.ico',
    '/api/docs',
];
function clientIp(req) {
    const forwarded = req?.headers?.['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim()) {
        return forwarded.split(',')[0].trim();
    }
    return req?.ip || req?.socket?.remoteAddress || undefined;
}
function normaliseRoute(req) {
    const raw = (req?.route?.path && `${req?.baseUrl || ''}${req.route.path}`) ||
        (req?.originalUrl || req?.url || '').split('?')[0] ||
        '/';
    return raw
        .replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, ':id')
        .replace(/\/\d+(?=\/|$)/g, '/:id')
        .slice(0, 500);
}
function shouldSkip(req) {
    const path = String(req?.originalUrl || req?.url || '').split('?')[0];
    return SKIP_PATHS.some((prefix) => path.startsWith(prefix));
}
let MetricsInterceptor = class MetricsInterceptor {
    reporter;
    constructor(reporter) {
        this.reporter = reporter;
    }
    intercept(context, next) {
        if (context.getType() !== 'http')
            return next.handle();
        const request = context.switchToHttp().getRequest();
        if (shouldSkip(request))
            return next.handle();
        const started = process.hrtime.bigint();
        const record = (statusCode) => {
            if (!this.reporter.maybeSample())
                return;
            const response = context.switchToHttp().getResponse();
            const user = request.user ?? {};
            this.reporter.enqueue({
                method: String(request.method || 'GET').toUpperCase(),
                route: normaliseRoute(request),
                path: String(request.originalUrl || request.url || '').split('?')[0],
                statusCode: statusCode ?? response?.statusCode ?? 200,
                durationMs: Number(process.hrtime.bigint() - started) / 1_000_000,
                ip: clientIp(request),
                userAgent: request.headers?.['user-agent'],
                userId: user.sub ?? user.id,
                username: user.username,
                organisationId: user.organizationId,
                ts: new Date().toISOString(),
            });
        };
        return next.handle().pipe((0, rxjs_1.tap)({
            next: () => record(),
            error: (error) => {
                record(typeof error?.getStatus === 'function'
                    ? error.getStatus()
                    : error?.status ?? 500);
            },
        }));
    }
};
exports.MetricsInterceptor = MetricsInterceptor;
exports.MetricsInterceptor = MetricsInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [metrics_reporter_1.MetricsReporter])
], MetricsInterceptor);
//# sourceMappingURL=metrics.interceptor.js.map