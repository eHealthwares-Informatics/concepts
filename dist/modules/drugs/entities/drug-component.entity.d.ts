import { PharmaceuticsEntity } from './pharmaceutics.entity';
import { GenericDrugEntity } from './generic-drug.entity';
import { GenericProductEntity } from './generic-product.entity';
export declare class DrugComponentEntity {
    id: string;
    name: string;
    unii: string | null;
    cas: string | null;
    inchikey: string | null;
    pubchemCid: string | null;
    molecularFormula: string | null;
    molecularWeight: string | null;
    iupacName: string | null;
    canonicalSmiles: string | null;
    substanceType: string | null;
    synonyms: string[] | null;
    taxonomy: Record<string, unknown> | null;
    provenanceSource: string[] | null;
    provenance: Record<string, unknown> | null;
    pharmaceutics: PharmaceuticsEntity[];
    genericDrugs: GenericDrugEntity[];
    genericProducts: GenericProductEntity[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
