import { OnApplicationBootstrap } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Repository } from "typeorm";
import { CountryEntity } from "../entities";
import { StateEntity } from "../../facilities/entities";
export interface CountriesSeedStats {
    countriesCreated: number;
    countriesUpdated: number;
    statesCreated: number;
    statesUpdated: number;
    skipped: boolean;
}
export interface CountriesSeedResult {
    success: boolean;
    message: string;
    stats: CountriesSeedStats;
}
export declare class CountriesSeederService implements OnApplicationBootstrap {
    private readonly countryRepo;
    private readonly stateRepo;
    private readonly configService;
    private readonly logger;
    constructor(countryRepo: Repository<CountryEntity>, stateRepo: Repository<StateEntity>, configService: ConfigService);
    onApplicationBootstrap(): void;
    seedCountries(): Promise<CountriesSeedResult>;
}
