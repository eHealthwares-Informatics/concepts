import { ClinicalGuidelineEntity } from './clinical-guideline.entity';
export declare class GuidelineEvidenceEntity {
    id: string;
    guidelineId: string;
    guideline: ClinicalGuidelineEntity;
    source: string;
    edition: string;
    section: string | null;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    protocolVersion: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
