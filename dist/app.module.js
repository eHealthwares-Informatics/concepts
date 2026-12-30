"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const request_metrics_module_1 = require("./common/request-metrics/request-metrics.module");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const concepts_module_1 = require("./modules/concepts/concepts.module");
const facilities_module_1 = require("./modules/facilities/facilities.module");
const countries_module_1 = require("./modules/countries/countries.module");
const entities_1 = require("./modules/countries/entities");
const api_explorer_module_1 = require("./modules/api-explorer/api-explorer.module");
const seed_module_1 = require("./seed/seed.module");
const drugs_module_1 = require("./modules/drugs/drugs.module");
const pharmacies_module_1 = require("./modules/pharmacies/pharmacies.module");
const entities_2 = require("./modules/pharmacies/entities");
const diagnostic_centers_module_1 = require("./modules/diagnostic-centers/diagnostic-centers.module");
const entities_3 = require("./modules/diagnostic-centers/entities");
const entities_4 = require("./modules/localities/entities");
const localities_module_1 = require("./modules/localities/localities.module");
const entities_5 = require("./modules/concepts/entities");
const entities_6 = require("./modules/facilities/entities");
const entities_7 = require("./modules/drugs/entities");
const entities_8 = require("./modules/drugs/entities");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            request_metrics_module_1.RequestMetricsModule.forRoot('concepts'),
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    type: configService.get('DB_TYPE', 'sqlite'),
                    database: configService.get('DB_NAME', 'coding-concepts.sqlite'),
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 5432),
                    username: configService.get('DB_USER', 'postgres'),
                    password: configService.get('DB_PASSWORD', 'postgres'),
                    entities: [
                        entities_5.ConceptCodingEntity,
                        entities_5.ConceptAttributeEntity,
                        entities_5.ConceptAttributeValueEntity,
                        entities_5.ExternalConceptMappingEntity,
                        entities_5.ImportTrackingEntity,
                        entities_6.FacilityEntity,
                        entities_1.CountryEntity,
                        entities_6.StateEntity,
                        entities_6.WardEntity,
                        entities_6.LgaEntity,
                        entities_6.FacilityTypeEntity,
                        entities_6.FacilityLevelEntity,
                        entities_7.PharmaceuticsEntity,
                        entities_7.DrugComponentEntity,
                        entities_7.DrugClassificationEntity,
                        entities_7.GenericProductEntity,
                        entities_7.GenericDrugEntity,
                        entities_7.FormulationEntity,
                        entities_7.DosageFormEntity,
                        entities_7.ManufacturerEntity,
                        entities_8.ClinicalGuidelineEntity,
                        entities_8.GuidelineDrugLineEntity,
                        entities_8.GuidelineDrugLineMatchEntity,
                        entities_8.GuidelineEvidenceEntity,
                        entities_2.PharmacyEntity,
                        entities_3.DiagnosticCenterEntity,
                        entities_4.LocalityEntity,
                        entities_4.LocalityAdminEntity,
                        entities_4.LocalityRelationEntity,
                    ],
                    synchronize: true,
                }),
            }),
            concepts_module_1.ConceptsModule,
            facilities_module_1.FacilitiesModule,
            countries_module_1.CountriesModule,
            drugs_module_1.DrugsModule,
            pharmacies_module_1.PharmaciesModule,
            diagnostic_centers_module_1.DiagnosticCentersModule,
            localities_module_1.LocalitiesModule,
            api_explorer_module_1.ApiExplorerModule,
            seed_module_1.SeedModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map