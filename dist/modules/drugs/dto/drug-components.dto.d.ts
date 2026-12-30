export declare class ListDrugComponentsDto {
    page?: number;
    limit?: number;
    search?: string;
    get offset(): number;
}
export declare class CreateDrugComponentDto {
    name: string;
    unii?: string;
    cas?: string;
    inchikey?: string;
    pubchemCid?: string;
    molecularFormula?: string;
    molecularWeight?: string;
    iupacName?: string;
    canonicalSmiles?: string;
    substanceType?: string;
    synonyms?: string[];
    taxonomy?: Record<string, unknown>;
    provenanceSource?: string[];
    provenance?: Record<string, unknown>;
}
export declare class UpdateDrugComponentDto {
    name?: string;
    unii?: string;
    cas?: string;
    inchikey?: string;
    pubchemCid?: string;
    molecularFormula?: string;
    molecularWeight?: string;
    iupacName?: string;
    canonicalSmiles?: string;
    substanceType?: string;
    synonyms?: string[];
    taxonomy?: Record<string, unknown>;
    provenanceSource?: string[];
    provenance?: Record<string, unknown>;
}
