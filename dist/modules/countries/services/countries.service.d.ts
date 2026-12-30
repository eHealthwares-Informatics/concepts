import { Repository } from "typeorm";
import { CountryEntity } from "../entities";
import { StateEntity } from "../../facilities/entities";
export declare class CountriesService {
    private readonly countryRepo;
    private readonly stateRepo;
    constructor(countryRepo: Repository<CountryEntity>, stateRepo: Repository<StateEntity>);
    list(): Promise<CountryEntity[]>;
    getByCode(code: string): Promise<CountryEntity>;
    statesForCountry(code: string): Promise<StateEntity[]>;
}
