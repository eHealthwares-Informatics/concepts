export declare class ListGenericProductsDto {
    page?: number;
    limit?: number;
    search?: string;
    genericDrugCode?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    get offset(): number;
}
export declare class CreateGenericProductDto {
    code: string;
    name: string;
    pharmaceuticsId: string;
    classificationCodes?: string[];
    classificationIds?: string[];
    dosageForm?: string;
    strength?: string;
    uomCode?: string;
    emdexCode?: string;
    formulationId?: string;
    dosageFormId?: string;
    manufacturerId?: string;
    isPrescriptionRequired?: boolean;
    source?: string;
    strengthValue?: string;
    strengthUnit?: string;
    componentIds?: string[];
}
export declare class UpdateGenericProductDto {
    code?: string;
    name?: string;
    pharmaceuticsId?: string;
    classificationCodes?: string[];
    classificationIds?: string[];
    dosageForm?: string;
    strength?: string;
    uomCode?: string;
    emdexCode?: string;
    formulationId?: string;
    dosageFormId?: string;
    manufacturerId?: string;
    isPrescriptionRequired?: boolean;
    source?: string;
    strengthValue?: string;
    strengthUnit?: string;
    componentIds?: string[];
}
