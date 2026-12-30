import { Repository } from 'typeorm';
import { ClinicalGuidelineEntity, GuidelineDrugLineEntity } from '../entities';
export interface GuidelineDto {
    id: string;
    slug: string;
    conditionName: string;
    guidelineSource: string;
    introduction: string | null;
    clinicalFeatures: Array<{
        type: string;
        features: string[];
    }> | null;
    differentialDiagnoses: string[];
    complications: string[];
    investigations: string[];
    prevention: string[];
    treatment: {
        goals?: string[];
        non_drug?: string[];
        drug?: string[];
        adverse_reactions_and_cautions?: string[];
        supportive_measures?: string[];
    } | null;
    prognosis: string | null;
    definitiveTreatment: string | null;
}
export interface GuidelineDrugLineDto {
    id: string;
    indication: string | null;
    rawText: string;
    genericDrugId: string | null;
    genericProductId: string | null;
    regimenRole: string;
    mappingStatus: string;
    mappingNote: string | null;
}
export declare class ClinicalGuidelinesService {
    private readonly repo;
    private readonly linesRepo;
    constructor(repo: Repository<ClinicalGuidelineEntity>, linesRepo: Repository<GuidelineDrugLineEntity>);
    list(query: {
        search?: string;
        limit?: number;
        offset?: number;
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
    }): Promise<{
        data: GuidelineDto[];
        meta: {
            total: number;
        };
    }>;
    getBySlug(slug: string): Promise<GuidelineDto>;
    get(id: string): Promise<GuidelineDto>;
    drugLinesForGuideline(guidelineId: string): Promise<GuidelineDrugLineDto[]>;
    guidelinesForGenericDrugs(genericDrugIds: string[]): Promise<GuidelineDto[]>;
    genericDrugsForGuideline(guidelineId: string): Promise<Array<{
        id: string;
        code: string;
        name: string;
    }>>;
}
