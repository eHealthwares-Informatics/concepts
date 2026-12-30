import { CountriesService } from "../services/countries.service";
import { CountryEntity } from "../entities";
export declare class CountriesController {
    private readonly countriesService;
    constructor(countriesService: CountriesService);
    list(): Promise<{
        data: CountryEntity[];
    }>;
    get(code: string): Promise<{
        data: CountryEntity;
    }>;
    states(code: string): Promise<{
        data: import("../../facilities/entities").StateEntity[];
    }>;
}
