"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RequestMetricsModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestMetricsModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const ip_access_guard_1 = require("./ip-access.guard");
const metrics_interceptor_1 = require("./metrics.interceptor");
const metrics_reporter_1 = require("./metrics.reporter");
const metrics_types_1 = require("./metrics.types");
let RequestMetricsModule = RequestMetricsModule_1 = class RequestMetricsModule {
    static forRoot(service, options = {}) {
        const providers = [
            { provide: metrics_types_1.METRICS_SERVICE, useValue: service },
            metrics_reporter_1.MetricsReporter,
            metrics_interceptor_1.MetricsInterceptor,
            ip_access_guard_1.IpAccessGuard,
            { provide: core_1.APP_INTERCEPTOR, useClass: metrics_interceptor_1.MetricsInterceptor },
        ];
        if (options.ipGuard !== false) {
            providers.push({ provide: core_1.APP_GUARD, useClass: ip_access_guard_1.IpAccessGuard });
        }
        return {
            module: RequestMetricsModule_1,
            providers,
            exports: [metrics_reporter_1.MetricsReporter],
        };
    }
};
exports.RequestMetricsModule = RequestMetricsModule;
exports.RequestMetricsModule = RequestMetricsModule = RequestMetricsModule_1 = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({})
], RequestMetricsModule);
//# sourceMappingURL=request-metrics.module.js.map