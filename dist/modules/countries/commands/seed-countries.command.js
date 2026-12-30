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
var SeedCountriesCommand_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedCountriesCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const countries_seeder_1 = require("../seeders/countries.seeder");
let SeedCountriesCommand = SeedCountriesCommand_1 = class SeedCountriesCommand extends nest_commander_1.CommandRunner {
    countriesSeeder;
    logger = new common_1.Logger(SeedCountriesCommand_1.name);
    constructor(countriesSeeder) {
        super();
        this.countriesSeeder = countriesSeeder;
    }
    async run() {
        try {
            const result = await this.countriesSeeder.seedCountries();
            this.logger.log(`✓ ${result.message}`);
            this.logger.log(`  Countries created: ${result.stats.countriesCreated}`);
            this.logger.log(`  Countries updated: ${result.stats.countriesUpdated}`);
            this.logger.log(`  States created: ${result.stats.statesCreated}`);
            this.logger.log(`  States updated: ${result.stats.statesUpdated}`);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.error(`Country seeding command failed: ${message}`);
            process.exit(1);
        }
    }
};
exports.SeedCountriesCommand = SeedCountriesCommand;
exports.SeedCountriesCommand = SeedCountriesCommand = SeedCountriesCommand_1 = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: "seed:countries",
        description: "Seed supported countries and their states/provinces",
    }),
    __metadata("design:paramtypes", [countries_seeder_1.CountriesSeederService])
], SeedCountriesCommand);
//# sourceMappingURL=seed-countries.command.js.map