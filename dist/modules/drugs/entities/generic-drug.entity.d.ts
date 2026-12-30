import { GenericProductEntity } from './generic-product.entity';
import { DrugClassificationEntity } from './drug-classification.entity';
import { ClinicalGuidelineEntity } from './clinical-guideline.entity';
import { DrugComponentEntity } from './drug-component.entity';
export declare class GenericDrugEntity {
    id: string;
    code: string;
    name: string;
    atcCode: string | null;
    source: string | null;
    profileType: string | null;
    provenanceSource: string[] | null;
    genericProducts: GenericProductEntity[];
    ingredients: DrugComponentEntity[];
    classifications: DrugClassificationEntity[];
    guidelines: ClinicalGuidelineEntity[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
