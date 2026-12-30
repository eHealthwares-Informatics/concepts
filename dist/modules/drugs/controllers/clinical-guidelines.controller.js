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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClinicalGuidelinesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const clinical_guidelines_dto_1 = require("../dto/clinical-guidelines.dto");
const clinical_guidelines_service_1 = require("../services/clinical-guidelines.service");
let ClinicalGuidelinesController = class ClinicalGuidelinesController {
    service;
    constructor(service) {
        this.service = service;
    }
    async list(query) {
        const { data, meta } = await this.service.list(query);
        return { data, meta };
    }
    async getBySlug(slug) {
        const data = await this.service.getBySlug(slug);
        return { data };
    }
    async get(id) {
        const data = await this.service.get(id);
        return { data };
    }
    async drugLines(id) {
        const data = await this.service.drugLinesForGuideline(id);
        return { data };
    }
    async genericDrugs(id) {
        const data = await this.service.genericDrugsForGuideline(id);
        return { data };
    }
};
exports.ClinicalGuidelinesController = ClinicalGuidelinesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List clinical guidelines (NSTG conditions)' }),
    (0, swagger_1.ApiOkResponse)({ description: 'Paged clinical guidelines' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [clinical_guidelines_dto_1.ListClinicalGuidelinesDto]),
    __metadata("design:returntype", Promise)
], ClinicalGuidelinesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('slug/:slug'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a guideline by condition slug (e.g. acne-vulgaris)' }),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClinicalGuidelinesController.prototype, "getBySlug", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a guideline by id' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClinicalGuidelinesController.prototype, "get", null);
__decorate([
    (0, common_1.Get)(':id/drug-lines'),
    (0, swagger_1.ApiOperation)({ summary: 'Resolved treatment drug lines for a guideline' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClinicalGuidelinesController.prototype, "drugLines", null);
__decorate([
    (0, common_1.Get)(':id/generic-drugs'),
    (0, swagger_1.ApiOperation)({ summary: 'Generic drugs referenced by a guideline' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ClinicalGuidelinesController.prototype, "genericDrugs", null);
exports.ClinicalGuidelinesController = ClinicalGuidelinesController = __decorate([
    (0, swagger_1.ApiTags)('drugs'),
    (0, common_1.Controller)('v1/clinical-guidelines'),
    __metadata("design:paramtypes", [clinical_guidelines_service_1.ClinicalGuidelinesService])
], ClinicalGuidelinesController);
//# sourceMappingURL=clinical-guidelines.controller.js.map