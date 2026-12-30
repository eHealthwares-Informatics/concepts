import { CommandRunner } from "nest-commander";
import { CountriesSeederService } from "../seeders/countries.seeder";
export declare class SeedCountriesCommand extends CommandRunner {
    private readonly countriesSeeder;
    private readonly logger;
    constructor(countriesSeeder: CountriesSeederService);
    run(): Promise<void>;
}
