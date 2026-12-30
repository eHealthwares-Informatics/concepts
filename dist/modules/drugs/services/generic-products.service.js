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
exports.GenericProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
const pharmaceutics_service_1 = require("./pharmaceutics.service");
const drug_components_service_1 = require("./drug-components.service");
function toDrugClassificationType(c) {
    return { id: c.id, code: c.code, type: c.type, name: c.name };
}
const GENERIC_PRODUCT_NULLABLE_FIELDS = [
    'dosageForm', 'strength', 'uomCode', 'emdexCode', 'source',
    'strengthValue', 'strengthUnit',
];
function toGenericDrugType(entity) {
    if (!entity)
        return null;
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
function toGenericProductType(entity) {
    const genericClassifications = entity.genericDrug?.classifications ?? [];
    return {
        id: entity.id,
        code: entity.code,
        name: entity.name,
        therapeuticClass: genericClassifications.find((c) => c.type === 'ndf')?.name ?? null,
        pharmaceuticalClass: genericClassifications.find((c) => c.type === 'emdex_pharmaceutical')?.name ?? null,
        dosageForm: entity.dosageForm,
        strength: entity.strength,
        uomCode: entity.uomCode,
        source: entity.source ?? null,
        strengthValue: entity.strengthValue ?? null,
        strengthUnit: entity.strengthUnit ?? null,
        components: (entity.components ?? []).map(drug_components_service_1.toDrugComponentType),
        generalUse: entity.pharmaceutics?.generalDrugUse ?? null,
        adultDosage: entity.pharmaceutics?.dosage ?? null,
        pediatricDosage: [entity.pharmaceutics?.dosePerAgeRange, entity.pharmaceutics?.dosePerWeightRange]
            .filter(Boolean)
            .join('\n') || null,
        appendixDosages: entity.pharmaceutics?.appendixDosages ?? null,
        emdexCode: entity.emdexCode,
        atcCode: entity.atcCode,
        ndfGenericCode: entity.ndfGenericCode,
        genericDrug: toGenericDrugType(entity.genericDrug ?? null),
        classifications: (entity.classifications ?? []).map(toDrugClassificationType),
        classificationIds: (entity.classifications ?? []).map((classification) => classification.id),
        isPrescriptionRequired: entity.isPrescriptionRequired,
        isControlledSubstance: entity.pharmaceutics?.isControlledSubstance ?? false,
        pharmaceutics: entity.pharmaceutics ? (0, pharmaceutics_service_1.toPharmaceuticsType)(entity.pharmaceutics) : null,
        createdAt: entity.createdAt.toISOString(),
        updatedAt: entity.updatedAt.toISOString(),
        deletedAt: entity.deletedAt ? entity.deletedAt.toISOString() : null,
    };
}
let GenericProductsService = class GenericProductsService {
    genericProductRepository;
    pharmaceuticsRepository;
    genericDrugRepository;
    classificationRepository;
    drugComponentRepository;
    constructor(genericProductRepository, pharmaceuticsRepository, genericDrugRepository, classificationRepository, drugComponentRepository) {
        this.genericProductRepository = genericProductRepository;
        this.pharmaceuticsRepository = pharmaceuticsRepository;
        this.genericDrugRepository = genericDrugRepository;
        this.classificationRepository = classificationRepository;
        this.drugComponentRepository = drugComponentRepository;
    }
    async list(query) {
        const qb = this.genericProductRepository
            .createQueryBuilder('gp')
            .leftJoinAndSelect('gp.pharmaceutics', 'p')
            .leftJoinAndSelect('gp.genericDrug', 'gd')
            .where('gp.deleted_at IS NULL')
            .orderBy(`gp.${query.sortBy ?? 'name'}`, query.sortOrder === 'desc' ? 'DESC' : 'ASC')
            .skip(query.offset)
            .take(query.limit);
        if (query.search) {
            qb.andWhere('(gp.code ILIKE :s OR gp.name ILIKE :s OR gp.emdex_code ILIKE :s)', {
                s: `%${query.search}%`,
            });
        }
        if (query.genericDrugCode) {
            qb.andWhere('gd.code = :gn', { gn: query.genericDrugCode });
        }
        const [data, total] = await qb.getManyAndCount();
        await this.hydrate(data);
        return { data: data.map(toGenericProductType), total };
    }
    async get(id) {
        const item = await this.genericProductRepository.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { pharmaceutics: true, genericDrug: true, classifications: true, components: true },
        });
        if (!item)
            throw new common_1.NotFoundException('Generic product not found');
        await this.hydrateDrugs([item]);
        return toGenericProductType(item);
    }
    async getByCode(code) {
        const item = await this.genericProductRepository.findOne({
            where: { code, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { pharmaceutics: true, genericDrug: true, classifications: true, components: true },
        });
        if (!item)
            throw new common_1.NotFoundException('Generic product not found');
        await this.hydrateDrugs([item]);
        return toGenericProductType(item);
    }
    async create(payload) {
        const duplicate = await this.genericProductRepository.findOne({
            where: { code: payload.code, deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (duplicate)
            throw new common_1.BadRequestException('Generic product code already exists');
        const pharmaceutics = await this.pharmaceuticsRepository.findOne({
            where: { id: payload.pharmaceuticsId, deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (!pharmaceutics)
            throw new common_1.BadRequestException('Pharmaceutics not found');
        const classifications = await this.resolveClassifications(payload.classificationCodes, payload.classificationIds);
        const components = await this.resolveComponents(payload.componentIds);
        const entity = this.genericProductRepository.create({
            code: payload.code,
            name: payload.name,
            dosageForm: payload.dosageForm ?? null,
            strength: payload.strength ?? null,
            uomCode: payload.uomCode ?? null,
            emdexCode: payload.emdexCode ?? null,
            source: payload.source ?? null,
            strengthValue: payload.strengthValue ?? null,
            strengthUnit: payload.strengthUnit ?? null,
            isPrescriptionRequired: payload.isPrescriptionRequired ?? false,
            pharmaceutics,
            classifications,
            components,
        });
        const saved = await this.genericProductRepository.save(entity);
        const full = await this.genericProductRepository.findOneOrFail({
            where: { id: saved.id, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { pharmaceutics: true, classifications: true, genericDrug: true, components: true },
        });
        await this.hydrateDrugs([full]);
        return toGenericProductType(full);
    }
    async update(id, payload) {
        const item = await this.genericProductRepository.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { pharmaceutics: true, components: true },
        });
        if (!item)
            throw new common_1.NotFoundException('Generic product not found');
        if (payload.code && payload.code !== item.code) {
            const duplicate = await this.genericProductRepository.findOne({
                where: { code: payload.code, deletedAt: (0, typeorm_2.IsNull)() },
            });
            if (duplicate)
                throw new common_1.BadRequestException('Generic product code already exists');
            item.code = payload.code;
        }
        if (payload.pharmaceuticsId) {
            const pharmaceutics = await this.pharmaceuticsRepository.findOne({
                where: { id: payload.pharmaceuticsId, deletedAt: (0, typeorm_2.IsNull)() },
            });
            if (!pharmaceutics)
                throw new common_1.BadRequestException('Pharmaceutics not found');
            item.pharmaceutics = pharmaceutics;
        }
        if (payload.classificationCodes !== undefined || payload.classificationIds !== undefined) {
            item.classifications = await this.resolveClassifications(payload.classificationCodes, payload.classificationIds);
        }
        if (payload.componentIds !== undefined) {
            item.components = await this.resolveComponents(payload.componentIds);
        }
        if (payload.name !== undefined)
            item.name = payload.name;
        for (const field of GENERIC_PRODUCT_NULLABLE_FIELDS) {
            if (payload[field] !== undefined) {
                item[field] = payload[field] ?? null;
            }
        }
        if (payload.isPrescriptionRequired !== undefined)
            item.isPrescriptionRequired = payload.isPrescriptionRequired;
        const saved = await this.genericProductRepository.save(item);
        const full = await this.genericProductRepository.findOneOrFail({
            where: { id: saved.id, deletedAt: (0, typeorm_2.IsNull)() },
            relations: { pharmaceutics: true, classifications: true, genericDrug: true, components: true },
        });
        await this.hydrateDrugs([full]);
        return toGenericProductType(full);
    }
    async remove(id) {
        const result = await this.genericProductRepository.softDelete({ id });
        if (!result.affected)
            throw new common_1.NotFoundException('Generic product not found');
    }
    async searchAll() {
        const items = await this.genericProductRepository.find({
            where: { deletedAt: (0, typeorm_2.IsNull)() },
            relations: {
                pharmaceutics: true,
                classifications: true,
                components: true,
                genericDrug: { classifications: true, ingredients: true },
            },
        });
        return items.map(toGenericProductType);
    }
    async hydrate(products) {
        if (!products.length)
            return;
        const ids = products.map((p) => p.id);
        const rows = await this.genericProductRepository
            .createQueryBuilder('gp')
            .leftJoinAndSelect('gp.classifications', 'c')
            .leftJoinAndSelect('gp.components', 'component')
            .where('gp.id IN (:...ids)', { ids })
            .getMany();
        const byId = new Map(rows.map((r) => [r.id, r]));
        for (const p of products) {
            const full = byId.get(p.id);
            p.classifications = full?.classifications ?? [];
            p.components = full?.components ?? [];
        }
        await this.hydrateDrugs(products);
    }
    async resolveComponents(ids) {
        if (!ids?.length)
            return [];
        const uniqueIds = [...new Set(ids.map((id) => id.trim()).filter(Boolean))];
        if (!uniqueIds.length)
            return [];
        const rows = await this.drugComponentRepository.find({
            where: { id: (0, typeorm_2.In)(uniqueIds), deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (rows.length !== uniqueIds.length) {
            const found = new Set(rows.map((row) => row.id));
            const missing = uniqueIds.filter((id) => !found.has(id));
            throw new common_1.BadRequestException(`Unknown component IDs: ${missing.join(', ')}`);
        }
        return rows;
    }
    async resolveClassifications(codes, ids) {
        if (ids !== undefined) {
            const uniqueIds = [...new Set(ids.map((id) => id.trim()).filter(Boolean))];
            if (!uniqueIds.length)
                return [];
            const rows = await this.classificationRepository.find({
                where: { id: (0, typeorm_2.In)(uniqueIds), deletedAt: (0, typeorm_2.IsNull)() },
            });
            if (rows.length !== uniqueIds.length) {
                const found = new Set(rows.map((row) => row.id));
                const missing = uniqueIds.filter((id) => !found.has(id));
                throw new common_1.BadRequestException(`Unknown classification IDs: ${missing.join(', ')}`);
            }
            return rows;
        }
        if (!codes?.length)
            return [];
        const uniqueCodes = [...new Set(codes.map((code) => code.trim()).filter(Boolean))];
        if (!uniqueCodes.length)
            return [];
        const rows = await this.classificationRepository.find({
            where: { code: (0, typeorm_2.In)(uniqueCodes), deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (rows.length !== uniqueCodes.length) {
            const found = new Set(rows.map((row) => row.code));
            const missing = uniqueCodes.filter((code) => !found.has(code));
            throw new common_1.BadRequestException(`Unknown classification codes: ${missing.join(', ')}`);
        }
        return rows;
    }
    async hydrateDrugs(products) {
        const drugIds = [...new Set(products.map((p) => p.genericDrug?.id).filter(Boolean))];
        if (!drugIds.length)
            return;
        const rows = await this.genericDrugRepository
            .createQueryBuilder('gd')
            .leftJoinAndSelect('gd.classifications', 'c')
            .leftJoinAndSelect('gd.ingredients', 'drugIngredient')
            .where('gd.id IN (:...ids)', { ids: drugIds })
            .getMany();
        const byId = new Map(rows.map((r) => [r.id, r]));
        for (const p of products) {
            if (!p.genericDrug)
                continue;
            const full = byId.get(p.genericDrug.id);
            p.genericDrug.classifications = full?.classifications ?? [];
            p.genericDrug.ingredients = full?.ingredients ?? [];
        }
    }
};
exports.GenericProductsService = GenericProductsService;
exports.GenericProductsService = GenericProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.GenericProductEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.PharmaceuticsEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(entities_1.GenericDrugEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(entities_1.DrugClassificationEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(entities_1.DrugComponentEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], GenericProductsService);
//# sourceMappingURL=generic-products.service.js.map