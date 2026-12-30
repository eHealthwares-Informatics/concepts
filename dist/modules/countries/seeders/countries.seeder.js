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
var CountriesSeederService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountriesSeederService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
const entities_2 = require("../../facilities/entities");
const countries_data_1 = require("../data/countries.data");
let CountriesSeederService = CountriesSeederService_1 = class CountriesSeederService {
    countryRepo;
    stateRepo;
    configService;
    logger = new common_1.Logger(CountriesSeederService_1.name);
    constructor(countryRepo, stateRepo, configService) {
        this.countryRepo = countryRepo;
        this.stateRepo = stateRepo;
        this.configService = configService;
    }
    onApplicationBootstrap() {
        const enabled = this.configService
            .get("SEED_COUNTRIES_ON_START", "true")
            .toLowerCase() !== "false";
        if (!enabled) {
            return;
        }
        this.seedCountries().catch((err) => {
            const message = err instanceof Error ? err.message : String(err);
            this.logger.error(`Country/state seed-on-start failed: ${message}`);
        });
    }
    async seedCountries() {
        const stats = {
            countriesCreated: 0,
            countriesUpdated: 0,
            statesCreated: 0,
            statesUpdated: 0,
            skipped: false,
        };
        const expectedStates = countries_data_1.COUNTRY_SEED_DATA.reduce((sum, country) => sum + country.states.length, 0);
        const [countryCount, stateCount] = await Promise.all([
            this.countryRepo.count(),
            this.stateRepo.count(),
        ]);
        if (countryCount >= countries_data_1.COUNTRY_SEED_DATA.length &&
            stateCount >= expectedStates) {
            stats.skipped = true;
            return {
                success: true,
                message: `Countries and states already seeded (${countryCount} countries, ${stateCount} states)`,
                stats,
            };
        }
        for (const countrySeed of countries_data_1.COUNTRY_SEED_DATA) {
            let country = await this.countryRepo.findOne({
                where: { code: countrySeed.code },
            });
            if (!country) {
                country = this.countryRepo.create({
                    code: countrySeed.code,
                    name: countrySeed.name,
                });
                await this.countryRepo.save(country);
                stats.countriesCreated += 1;
            }
            else if (country.name !== countrySeed.name) {
                country.name = countrySeed.name;
                await this.countryRepo.save(country);
                stats.countriesUpdated += 1;
            }
            for (const stateSeed of countrySeed.states) {
                let state = await this.stateRepo.findOne({
                    where: { code: stateSeed.code },
                });
                if (!state) {
                    state = this.stateRepo.create({
                        code: stateSeed.code,
                        name: stateSeed.name,
                        countryCode: countrySeed.code,
                    });
                    await this.stateRepo.save(state);
                    stats.statesCreated += 1;
                }
                else if (state.name !== stateSeed.name ||
                    state.countryCode !== countrySeed.code) {
                    state.name = stateSeed.name;
                    state.countryCode = countrySeed.code;
                    await this.stateRepo.save(state);
                    stats.statesUpdated += 1;
                }
            }
        }
        this.logger.log(`Countries seeding ${stats.countriesCreated}/${stats.countriesUpdated} countries, ` +
            `${stats.statesCreated}/${stats.statesUpdated} states`);
        return {
            success: true,
            message: `Seeded ${stats.countriesCreated} countries and ${stats.statesCreated} states`,
            stats,
        };
    }
};
exports.CountriesSeederService = CountriesSeederService;
exports.CountriesSeederService = CountriesSeederService = CountriesSeederService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.CountryEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_2.StateEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        config_1.ConfigService])
], CountriesSeederService);
//# sourceMappingURL=countries.seeder.js.map