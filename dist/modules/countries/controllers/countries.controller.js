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
exports.CountriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const countries_service_1 = require("../services/countries.service");
const entities_1 = require("../entities");
let CountriesController = class CountriesController {
    countriesService;
    constructor(countriesService) {
        this.countriesService = countriesService;
    }
    async list() {
        return { data: await this.countriesService.list() };
    }
    async get(code) {
        return { data: await this.countriesService.getByCode(code) };
    }
    async states(code) {
        return { data: await this.countriesService.statesForCountry(code) };
    }
};
exports.CountriesController = CountriesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: "List supported countries",
        description: "Countries available for clinician practice, residence and licensing.",
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Array of countries",
        type: [entities_1.CountryEntity],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CountriesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(":code"),
    (0, swagger_1.ApiOperation)({ summary: "Get a country by ISO alpha-2 code" }),
    (0, swagger_1.ApiParam)({ name: "code", example: "NG" }),
    __param(0, (0, common_1.Param)("code")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CountriesController.prototype, "get", null);
__decorate([
    (0, common_1.Get)(":code/states"),
    (0, swagger_1.ApiOperation)({
        summary: "List states/provinces for a country",
        description: "First-level administrative divisions (states, provinces, regions, counties).",
    }),
    (0, swagger_1.ApiParam)({ name: "code", example: "NG" }),
    __param(0, (0, common_1.Param)("code")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CountriesController.prototype, "states", null);
exports.CountriesController = CountriesController = __decorate([
    (0, swagger_1.ApiTags)("Countries"),
    (0, common_1.Controller)("v1/countries"),
    __metadata("design:paramtypes", [countries_service_1.CountriesService])
], CountriesController);
//# sourceMappingURL=countries.controller.js.map