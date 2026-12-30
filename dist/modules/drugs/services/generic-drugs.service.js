"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenericDrugsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
const drug_components_service_1 = require("./drug-components.service");
function toDrugClassificationType(c) {
    return { id: c.id, code: c.code, type: c.type, name: c.name };
}
function toGenericDrugType(entity) {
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
        ingredients: (entity.ingredients ?? []).map(drug_components_service_1.toDrugComponentType),
        classifications: classifications.map(toDrugClassificationType),
        createdAt: entity.createdAt.toISOString(),
        updatedAt: entity.updatedAt.toISOString(),
        deletedAt: entity.deletedAt ? entity.deletedAt.toISOString() : null,
    };
}
let GenericDrugsService = class GenericDrugsService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async list(query) {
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
    async getByCode(code) {
        const item = await this.repo.findOne({
            where: { code, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { classifications: true, ingredients: true },
        });
        if (!item)
            throw new common_1.NotFoundException('Generic drug not found');
        return toGenericDrugType(item);
    }
    async get(id) {
        const item = await this.repo.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { classifications: true, ingredients: true },
        });
        if (!item)
            throw new common_1.NotFoundException('Generic drug not found');
        return toGenericDrugType(item);
    }
    async hydrateRelations(entities) {
        if (!entities.length)
            return;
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
};
exports.GenericDrugsService = GenericDrugsService;
exports.GenericDrugsService = GenericDrugsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.GenericDrugEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], GenericDrugsService);
//# sourceMappingURL=generic-drugs.service.js.map