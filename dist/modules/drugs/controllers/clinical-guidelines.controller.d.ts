import { ListClinicalGuidelinesDto } from '../dto/clinical-guidelines.dto';
import { ClinicalGuidelinesService } from '../services/clinical-guidelines.service';
import type { GuidelineDto, GuidelineDrugLineDto } from '../services/clinical-guidelines.service';
export declare class ClinicalGuidelinesController {
    private readonly service;
    constructor(service: ClinicalGuidelinesService);
    list(query: ListClinicalGuidelinesDto): Promise<{
        data: GuidelineDto[];
        meta: {
            total: number;
        };
    }>;
    getBySlug(slug: string): Promise<{
        data: GuidelineDto;
    }>;
    get(id: string): Promise<{
        data: GuidelineDto;
    }>;
    drugLines(id: string): Promise<{
        data: GuidelineDrugLineDto[];
    }>;
    genericDrugs(id: string): Promise<{
        data: Array<{
            id: string;
            code: string;
            name: string;
        }>;
    }>;
}
