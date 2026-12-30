"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountriesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const entities_1 = require("./entities");
const entities_2 = require("../facilities/entities");
const countries_service_1 = require("./services/countries.service");
const countries_controller_1 = require("./controllers/countries.controller");
const countries_seeder_1 = require("./seeders/countries.seeder");
const seed_countries_command_1 = require("./commands/seed-countries.command");
let CountriesModule = class CountriesModule {
};
exports.CountriesModule = CountriesModule;
exports.CountriesModule = CountriesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.CountryEntity, entities_2.StateEntity])],
        controllers: [countries_controller_1.CountriesController],
        providers: [countries_service_1.CountriesService, countries_seeder_1.CountriesSeederService, seed_countries_command_1.SeedCountriesCommand],
        exports: [countries_service_1.CountriesService, countries_seeder_1.CountriesSeederService, typeorm_1.TypeOrmModule],
    })
], CountriesModule);
//# sourceMappingURL=countries.module.js.map