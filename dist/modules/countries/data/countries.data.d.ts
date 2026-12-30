export interface CountryStateSeed {
    code: string;
    name: string;
}
export interface CountrySeed {
    code: string;
    name: string;
    states: CountryStateSeed[];
}
export declare const COUNTRY_SEED_DATA: CountrySeed[];
