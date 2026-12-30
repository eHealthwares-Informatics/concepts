import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import type { DrugComponentType } from '../types/drugs.types';
import { CreateDrugComponentDto, ListDrugComponentsDto, UpdateDrugComponentDto } from '../dto/drug-components.dto';
import { DrugComponentEntity } from '../entities';

export const toDrugComponentType = (entity: DrugComponentEntity): DrugComponentType => ({
  id: entity.id,
  name: entity.name,
  unii: entity.unii ?? null,
  cas: entity.cas ?? null,
  inchikey: entity.inchikey ?? null,
  pubchemCid: entity.pubchemCid ?? null,
  molecularFormula: entity.molecularFormula ?? null,
  molecularWeight: entity.molecularWeight ?? null,
  iupacName: entity.iupacName ?? null,
  canonicalSmiles: entity.canonicalSmiles ?? null,
  substanceType: entity.substanceType ?? null,
  synonyms: entity.synonyms ?? null,
  taxonomy: entity.taxonomy ?? null,
  provenanceSource: entity.provenanceSource ?? null,
  provenance: entity.provenance ?? null,
  createdAt: entity.createdAt.toISOString(),
  updatedAt: entity.updatedAt.toISOString(),
  deletedAt: entity.deletedAt ? entity.deletedAt.toISOString() : null,
});

const DRUG_COMPONENT_NULLABLE_FIELDS = [
  'unii', 'cas', 'inchikey', 'pubchemCid', 'molecularFormula', 'molecularWeight',
  'iupacName', 'canonicalSmiles', 'substanceType', 'synonyms', 'taxonomy',
  'provenanceSource', 'provenance',
] as const;

@Injectable()
export class DrugComponentsService {
  constructor(
    @InjectRepository(DrugComponentEntity)
    private readonly drugComponentRepository: Repository<DrugComponentEntity>,
  ) {}

  async list(query: ListDrugComponentsDto): Promise<{ data: DrugComponentType[]; total: number }> {
    const qb = this.drugComponentRepository
      .createQueryBuilder('drug_component')
      .where('drug_component.deleted_at IS NULL')
      .orderBy('drug_component.updated_at', 'DESC')
      .skip(query.offset)
      .take(query.limit);

    if (query.search) {
      qb.andWhere('drug_component.name ILIKE :search', { search: `%${query.search}%` });
    }

    const [data, total] = await qb.getManyAndCount();
    return { data: data.map(toDrugComponentType), total };
  }

  async get(id: string): Promise<DrugComponentType> {
    const item = await this.drugComponentRepository.findOne({
      where: { id, deletedAt: IsNull() },
    });
    if (!item) throw new NotFoundException('Drug component not found');
    return toDrugComponentType(item);
  }

  async create(payload: CreateDrugComponentDto): Promise<DrugComponentType> {
    const duplicate = await this.drugComponentRepository.findOne({
      where: { name: payload.name, deletedAt: IsNull() },
    });
    if (duplicate) throw new BadRequestException('Drug component name already exists');

    const entity = this.drugComponentRepository.create({
      name: payload.name,
      unii: payload.unii ?? null,
      cas: payload.cas ?? null,
      inchikey: payload.inchikey ?? null,
      pubchemCid: payload.pubchemCid ?? null,
      molecularFormula: payload.molecularFormula ?? null,
      molecularWeight: payload.molecularWeight ?? null,
      iupacName: payload.iupacName ?? null,
      canonicalSmiles: payload.canonicalSmiles ?? null,
      substanceType: payload.substanceType ?? null,
      synonyms: payload.synonyms ?? null,
      taxonomy: payload.taxonomy ?? null,
      provenanceSource: payload.provenanceSource ?? null,
      provenance: payload.provenance ?? null,
    });
    const saved = await this.drugComponentRepository.save(entity);
    return toDrugComponentType(saved);
  }

  async update(id: string, payload: UpdateDrugComponentDto): Promise<DrugComponentType> {
    const item = await this.drugComponentRepository.findOne({
      where: { id, deletedAt: IsNull() },
    });
    if (!item) throw new NotFoundException('Drug component not found');

    if (payload.name && payload.name !== item.name) {
      const duplicate = await this.drugComponentRepository.findOne({
        where: { name: payload.name, deletedAt: IsNull() },
      });
      if (duplicate) throw new BadRequestException('Drug component name already exists');
      item.name = payload.name;
    }

    for (const field of DRUG_COMPONENT_NULLABLE_FIELDS) {
      if (payload[field] !== undefined) {
        (item as any)[field] = payload[field] ?? null;
      }
    }

    const saved = await this.drugComponentRepository.save(item);
    return toDrugComponentType(saved);
  }

  async remove(id: string): Promise<void> {
    const result = await this.drugComponentRepository.softDelete({ id });
    if (!result.affected) throw new NotFoundException('Drug component not found');
  }
}
