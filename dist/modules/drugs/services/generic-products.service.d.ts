import { Repository } from 'typeorm';
import type { GenericProductType } from '../types/drugs.types';
import { CreateGenericProductDto, ListGenericProductsDto, UpdateGenericProductDto } from '../dto/generic-products.dto';
import { DrugClassificationEntity, DrugComponentEntity, GenericDrugEntity, GenericProductEntity, PharmaceuticsEntity } from '../entities';
export declare class GenericProductsService {
    private readonly genericProductRepository;
    private readonly pharmaceuticsRepository;
    private readonly genericDrugRepository;
    private readonly classificationRepository;
    private readonly drugComponentRepository;
    constructor(genericProductRepository: Repository<GenericProductEntity>, pharmaceuticsRepository: Repository<PharmaceuticsEntity>, genericDrugRepository: Repository<GenericDrugEntity>, classificationRepository: Repository<DrugClassificationEntity>, drugComponentRepository: Repository<DrugComponentEntity>);
    list(query: ListGenericProductsDto): Promise<{
        data: GenericProductType[];
        total: number;
    }>;
    get(id: string): Promise<GenericProductType>;
    getByCode(code: string): Promise<GenericProductType>;
    create(payload: CreateGenericProductDto): Promise<GenericProductType>;
    update(id: string, payload: UpdateGenericProductDto): Promise<GenericProductType>;
    remove(id: string): Promise<void>;
    searchAll(): Promise<GenericProductType[]>;
    private hydrate;
    private resolveComponents;
    private resolveClassifications;
    private hydrateDrugs;
}
