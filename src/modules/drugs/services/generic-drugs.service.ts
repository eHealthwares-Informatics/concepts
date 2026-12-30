import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { ListGenericDrugsDto } from '../dto/generic-drugs.dto';
import { GenericDrugEntity } from '../entities';
import type { DrugClassificationType, GenericDrugType } from '../types/drugs.types';
import { toDrugComponentType } from './drug-components.service';

function toDrugClassificationType(c: { id: string; code: string; type: string; name: string }): DrugClassificationType {
  return { id: c.id, code: c.code, type: c.type, name: c.name };
}

function toGenericDrugType(entity: GenericDrugEntity): GenericDrugType {
  const classifications = entity.classifications ?? [];
  return {
    id: entity.id,
    code: entity.code,
    name: entity.name,
    genericClass: classifications.find((c) => c.type === 'ndf')?.name ?? null,
    pharmaceuticalClass: classifications.find((c) => c.type === 'emdex_pharmaceutical')?.name ?? null,
    atcCode: entity.atcCode,
    source: entity.source,
    profileType: entity.profileType ?? null,
    provenanceSource: entity.provenanceSource ?? null,
    ingredients: (entity.ingredients ?? []).map(toDrugComponentType),
    classifications: classifications.map(toDrugClassificationType),
    createdAt: entity.createdAt.toISOString(),
    updatedAt: entity.updatedAt.toISOString(),
    deletedAt: entity.deletedAt ? entity.deletedAt.toISOString() : null,
  };
}

@Injectable()
export class GenericDrugsService {
  constructor(
    @InjectRepository(GenericDrugEntity)
    private readonly repo: Repository<GenericDrugEntity>,
  ) {}

  async list(query: ListGenericDrugsDto): Promise<{ data: GenericDrugType[]; total: number }> {
    const qb = this.repo
      .createQueryBuilder('gd')
      .leftJoin('gd.classifications', 'classification')
      .where('gd.deleted_at IS NULL')
      .orderBy(`gd.${query.sortBy ?? 'name'}`, query.sortOrder === 'desc' ? 'DESC' : 'ASC')
      .skip(query.offset)
      .take(query.limit);
    if (query.search) {
      qb.andWhere('(gd.code ILIKE :s OR gd.name ILIKE :s OR classification.name ILIKE :s)', {
        s: `%${query.search}%`,
      }).distinct(true);
    }
    const [data, total] = await qb.getManyAndCount();
    await this.hydrateRelations(data);
    return { data: data.map(toGenericDrugType), total };
  }

  async getByCode(code: string): Promise<GenericDrugType> {
    const item = await this.repo.findOne({
      where: { code, deletedAt: IsNull() },
      relations: { classifications: true, ingredients: true },
    });
    if (!item) throw new NotFoundException('Generic drug not found');
    return toGenericDrugType(item);
  }

  async get(id: string): Promise<GenericDrugType> {
    const item = await this.repo.findOne({
      where: { id, deletedAt: IsNull() },
      relations: { classifications: true, ingredients: true },
    });
    if (!item) throw new NotFoundException('Generic drug not found');
    return toGenericDrugType(item);
  }

  private async hydrateRelations(entities: GenericDrugEntity[]): Promise<void> {
    if (!entities.length) return;
    const ids = entities.map((e) => e.id);
    const rows = await this.repo
      .createQueryBuilder('gd')
      .leftJoinAndSelect('gd.classifications', 'c')
      .leftJoinAndSelect('gd.ingredients', 'ingredient')
      .where('gd.id IN (:...ids)', { ids })
      .getMany();
    const byId = new Map(rows.map((r) => [r.id, r]));
    for (const ent of entities) {
      const full = byId.get(ent.id);
      ent.classifications = full?.classifications ?? [];
      ent.ingredients = full?.ingredients ?? [];
    }
  }
}
