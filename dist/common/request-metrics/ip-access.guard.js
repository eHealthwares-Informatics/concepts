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
Object.defineProperty(exports, "__esModule", { value: true });
exports.IpAccessGuard = void 0;
const common_1 = require("@nestjs/common");
const http = __importStar(require("node:http"));
const https = __importStar(require("node:https"));
const metrics_types_1 = require("./metrics.types");
const SKIP_PATHS = ['/health', '/metrics', '/api/metrics'];
const DEFAULT_CONFIG = {
    enabled: false,
    windowMs: 60_000,
    maxRequests: 100,
    rules: [],
};
function normalizeIp(value) {
    if (!value)
        return '';
    let ip = String(value).trim();
    ip = ip.replace(/^::ffff:/i, '').replace(/%.*$/, '');
    return ip;
}
function requestIp(req) {
    const forwarded = req?.headers?.['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim()) {
        return normalizeIp(forwarded.split(',')[0]);
    }
    return normalizeIp(req?.ip || req?.socket?.remoteAddress || '');
}
function ipv4Parts(value) {
    const parts = value.split('.');
    if (parts.length !== 4)
        return null;
    const numbers = parts.map(Number);
    return numbers.every((n) => Number.isInteger(n) && n >= 0 && n <= 255)
        ? numbers
        : null;
}
function ipv4Long(parts) {
    return ((((parts[0] << 24) >>> 0) +
        ((parts[1] << 16) >>> 0) +
        ((parts[2] << 8) >>> 0) +
        parts[3]) >>>
        0);
}
function matchesCidr4(ip, pattern) {
    const [network, bitsRaw] = pattern.split('/');
    const bits = Number(bitsRaw);
    const ipParts = ipv4Parts(ip);
    const netParts = ipv4Parts(network);
    if (!ipParts || !netParts || !Number.isInteger(bits) || bits < 0 || bits > 32) {
        return false;
    }
    if (bits === 0)
        return true;
    const mask = bits === 32 ? 0xffffffff : (0xffffffff << (32 - bits)) >>> 0;
    return (ipv4Long(ipParts) & mask) === (ipv4Long(netParts) & mask);
}
function matchesGlob(ip, pattern) {
    const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`^${escaped.split('*').join('.*')}$`, 'i');
    return regex.test(ip);
}
function ipMatches(rawIp, rawPattern) {
    const ip = normalizeIp(rawIp);
    const pattern = String(rawPattern ?? '').trim();
    if (!ip || !pattern)
        return false;
    if (pattern.includes('/')) {
        if (pattern.includes(':') || ip.includes(':')) {
            const [network, bitsRaw] = pattern.split('/');
            const bits = Number(bitsRaw);
            if (!network || !Number.isInteger(bits) || bits < 0 || bits > 128) {
                return false;
            }
            if (bits === 0)
                return true;
            const expand = (value) => {
                const [head, tail] = value.toLowerCase().split('::');
                const headParts = head ? head.split(':') : [];
                const tailParts = tail ? tail.split(':') : [];
                const missing = 8 - headParts.length - tailParts.length;
                return [
                    ...headParts,
                    ...Array.from({ length: Math.max(missing, 0) }, () => '0'),
                    ...tailParts,
                ].map((part) => (part || '0').padStart(4, '0'));
            };
            if (!ip.includes(':') || !network.includes(':'))
                return false;
            const ipParts = expand(ip);
            const netParts = expand(normalizeIp(network));
            if (ipParts.length !== 8 || netParts.length !== 8)
                return false;
            let remaining = bits;
            for (let i = 0; i < 8 && remaining > 0; i++) {
                const take = Math.min(16, remaining);
                const mask = take === 16 ? 0xffff : (0xffff << (16 - take)) & 0xffff;
                if ((parseInt(ipParts[i], 16) & mask) !== (parseInt(netParts[i], 16) & mask)) {
                    return false;
                }
                remaining -= take;
            }
            return true;
        }
        return matchesCidr4(ip, pattern);
    }
    if (pattern.includes('*'))
        return matchesGlob(ip, pattern);
    return ip.toLowerCase() === normalizeIp(pattern).toLowerCase();
}
function evaluate(ip, rules) {
    const enabled = rules
        .filter((rule) => rule.enabled !== false)
        .slice()
        .sort((a, b) => (a.priority ?? 100) - (b.priority ?? 100));
    const matched = enabled.filter((rule) => ipMatches(ip, rule.pattern));
    if (matched.some((rule) => rule.action === 'block'))
        return 'block';
    if (matched.some((rule) => rule.action === 'allow'))
        return 'allow';
    return null;
}
let IpAccessGuard = class IpAccessGuard {
    service;
    config = DEFAULT_CONFIG;
    loaded = false;
    timer;
    buckets = new Map();
    constructor(service) {
        this.service = service;
    }
    onModuleInit() {
        if (!this.enabled())
            return;
        void this.refresh();
        this.timer = setInterval(() => {
            void this.refresh();
            this.cleanup();
        }, 30_000);
        this.timer.unref?.();
    }
    onModuleDestroy() {
        if (this.timer)
            clearInterval(this.timer);
    }
    enabled() {
        return process.env.METRICS_IP_GUARD_ENABLED !== 'false';
    }
    securityUrl() {
        if (process.env.METRICS_SECURITY_URL)
            return process.env.METRICS_SECURITY_URL;
        const collector = process.env.METRICS_COLLECTOR_URL ||
            'http://rxsoft:8001/api/metrics/ingest';
        if (!collector)
            return undefined;
        return `${collector.replace(/\/ingest\/?$/, '/security-config')}?service=${encodeURIComponent(this.service)}`;
    }
    async refresh() {
        const url = this.securityUrl();
        if (!url)
            return;
        try {
            const data = await this.getJson(url);
            if (!data || typeof data !== 'object')
                return;
            this.config = {
                enabled: Boolean(data.enabled),
                windowMs: Number(data.windowMs) || 60_000,
                maxRequests: Number(data.maxRequests) || 100,
                rules: Array.isArray(data.rules) ? data.rules : [],
            };
            this.loaded = true;
        }
        catch {
        }
    }
    getJson(rawUrl) {
        return new Promise((resolve, reject) => {
            try {
                const url = new URL(rawUrl);
                const lib = url.protocol === 'https:' ? https : http;
                const request = lib.get({
                    hostname: url.hostname,
                    port: url.port || (url.protocol === 'https:' ? 443 : 80),
                    path: `${url.pathname}${url.search}`,
                    headers: process.env.INTERNAL_API_KEY
                        ? { 'x-api-key': process.env.INTERNAL_API_KEY }
                        : {},
                    timeout: 3000,
                }, (response) => {
                    let body = '';
                    response.on('data', (chunk) => {
                        body += chunk;
                        if (body.length > 1_000_000)
                            request.destroy();
                    });
                    response.on('end', () => {
                        try {
                            resolve(JSON.parse(body));
                        }
                        catch (error) {
                            reject(error);
                        }
                    });
                });
                request.on('timeout', () => request.destroy());
                request.on('error', reject);
            }
            catch (error) {
                reject(error);
            }
        });
    }
    cleanup() {
        const now = Date.now();
        for (const [key, bucket] of this.buckets) {
            if (bucket.resetAt <= now)
                this.buckets.delete(key);
        }
    }
    async canActivate(context) {
        if (!this.enabled())
            return true;
        const request = context.switchToHttp().getRequest();
        const path = String(request?.originalUrl || request?.url || '').split('?')[0];
        if (SKIP_PATHS.some((prefix) => path.startsWith(prefix)))
            return true;
        const internalKey = process.env.INTERNAL_API_KEY;
        if (internalKey && request?.headers?.['x-api-key'] === internalKey)
            return true;
        const ip = requestIp(request);
        if (!ip)
            return true;
        const decision = evaluate(ip, this.config.rules);
        if (decision === 'block') {
            throw new common_1.HttpException('Too Many Requests', 429);
        }
        if (decision === 'allow')
            return true;
        if (!this.config.enabled)
            return true;
        const now = Date.now();
        const bucket = this.buckets.get(ip);
        if (!bucket || bucket.resetAt <= now) {
            this.buckets.set(ip, { count: 1, resetAt: now + this.config.windowMs });
            return true;
        }
        bucket.count += 1;
        if (bucket.count > this.config.maxRequests) {
            throw new common_1.HttpException('Too Many Requests', 429);
        }
        return true;
    }
};
exports.IpAccessGuard = IpAccessGuard;
exports.IpAccessGuard = IpAccessGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(metrics_types_1.METRICS_SERVICE)),
    __metadata("design:paramtypes", [String])
], IpAccessGuard);
//# sourceMappingURL=ip-access.guard.js.map