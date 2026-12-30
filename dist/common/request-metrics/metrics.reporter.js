"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var MetricsReporter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsReporter = void 0;
const common_1 = require("@nestjs/common");
const http = __importStar(require("node:http"));
const https = __importStar(require("node:https"));
const metrics_types_1 = require("./metrics.types");
const MAX_BUFFER = 1000;
const FLUSH_INTERVAL_MS = 5000;
let MetricsReporter = MetricsReporter_1 = class MetricsReporter {
    service;
    logger = new common_1.Logger(MetricsReporter_1.name);
    buffer = [];
    timer;
    constructor(service) {
        this.service = service;
    }
    onModuleInit() {
        if (!this.enabled())
            return;
        this.timer = setInterval(() => this.flush(), FLUSH_INTERVAL_MS);
        this.timer.unref?.();
    }
    onModuleDestroy() {
        if (this.timer)
            clearInterval(this.timer);
        this.flush();
    }
    enqueue(event) {
        if (!this.enabled())
            return;
        if (this.buffer.length >= MAX_BUFFER)
            this.buffer.shift();
        this.buffer.push(event);
    }
    enabled() {
        return process.env.METRICS_ENABLED !== 'false';
    }
    sampleRate() {
        const value = Number(process.env.METRICS_SAMPLE_RATE ?? 1);
        if (!Number.isFinite(value))
            return 1;
        return Math.max(0, Math.min(1, value));
    }
    maybeSample() {
        return Math.random() < this.sampleRate();
    }
    flush() {
        if (!this.enabled() || this.buffer.length === 0)
            return;
        const events = this.buffer.splice(0, this.buffer.length);
        const url = this.collectorUrl();
        if (!url)
            return;
        const body = JSON.stringify({ service: this.service, events });
        this.postJson(url, body);
    }
    collectorUrl() {
        const url = process.env.METRICS_COLLECTOR_URL ||
            'http://rxsoft:8001/api/metrics/ingest';
        return url?.trim() || undefined;
    }
    postJson(rawUrl, body) {
        try {
            const url = new URL(rawUrl);
            const lib = url.protocol === 'https:' ? https : http;
            const request = lib.request({
                hostname: url.hostname,
                port: url.port || (url.protocol === 'https:' ? 443 : 80),
                path: `${url.pathname}${url.search}`,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(body),
                    ...(process.env.INTERNAL_API_KEY
                        ? { 'x-api-key': process.env.INTERNAL_API_KEY }
                        : {}),
                },
                timeout: 4000,
            }, (response) => {
                response.resume();
            });
            request.on('timeout', () => request.destroy());
            request.on('error', () => {
            });
            request.write(body);
            request.end();
        }
        catch {
        }
    }
};
exports.MetricsReporter = MetricsReporter;
exports.MetricsReporter = MetricsReporter = MetricsReporter_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(metrics_types_1.METRICS_SERVICE)),
    __metadata("design:paramtypes", [String])
], MetricsReporter);
//# sourceMappingURL=metrics.reporter.js.map