import { GenericProductEntity } from './generic-product.entity';
export declare class ManufacturerEntity {
    id: string;
    code: string;
    name: string;
    country: string | null;
    phone: string | null;
    email: string | null;
    website: string | null;
    address: string | null;
    normalizedName: string | null;
    aliases: string[] | null;
    applicantIds: string[] | null;
    manufacturerIds: string[] | null;
    mergedCodes: string[] | null;
    nProducts: number | null;
    isManufacturer: boolean | null;
    isApplicant: boolean | null;
    nafdacSources: string | null;
    seedCode: string | null;
    seedName: string | null;
    seedMatchMethod: string | null;
    distributor: string[] | null;
    sources: string[] | null;
    genericProducts: GenericProductEntity[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
