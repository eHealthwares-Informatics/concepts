import { GenericDrugEntity } from './generic-drug.entity';
import { GenericProductEntity } from './generic-product.entity';
import { DrugClassificationEntity } from './drug-classification.entity';
import { GuidelineEvidenceEntity } from './guideline-evidence.entity';
export declare class ClinicalGuidelineEntity {
    id: string;
    slug: string;
    conditionName: string;
    guidelineSource: string;
    introduction: string | null;
    clinicalFeatures: Array<{
        type: string;
        features: string[];
    }> | null;
    differentialDiagnoses: string[] | null;
    complications: string[] | null;
    investigations: string[] | null;
    prevention: string[] | null;
    treatment: {
        goals?: string[];
        non_drug?: string[];
        drug?: string[];
        adverse_reactions_and_cautions?: string[];
        supportive_measures?: string[];
    } | null;
    prognosis: string | null;
    definitiveTreatment: string | null;
    genericDrugs: GenericDrugEntity[];
    genericProducts: GenericProductEntity[];
    drugLines: GuidelineDrugLineEntity[];
    evidence: GuidelineEvidenceEntity[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
export declare class GuidelineDrugLineEntity {
    id: string;
    guidelineId: string;
    guideline: ClinicalGuidelineEntity;
    indication: string | null;
    rawText: string;
    genericDrugId: string | null;
    genericDrug: GenericDrugEntity | null;
    genericProductId: string | null;
    genericProduct: GenericProductEntity | null;
    regimenRole: string;
    mappingStatus: string;
    mappingNote: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
export declare class GuidelineDrugLineMatchEntity {
    id: string;
    guidelineSlug: string | null;
    conditionName: string | null;
    lineId: string | null;
    line: GuidelineDrugLineEntity | null;
    indication: string | null;
    mentionIndex: number | null;
    mentionText: string | null;
    rawText: string | null;
    matchType: string | null;
    mappingStatus: string;
    confidence: string | null;
    rationale: string | null;
    model: string | null;
    nonDrug: boolean;
    reviewDecision: string | null;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    genericDrugs: GenericDrugEntity[];
    genericProducts: GenericProductEntity[];
    drugClassifications: DrugClassificationEntity[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
