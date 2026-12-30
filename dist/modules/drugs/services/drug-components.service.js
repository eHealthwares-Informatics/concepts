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
exports.DrugComponentsService = exports.toDrugComponentType = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
const toDrugComponentType = (entity) => ({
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
exports.toDrugComponentType = toDrugComponentType;
const DRUG_COMPONENT_NULLABLE_FIELDS = [
    'unii', 'cas', 'inchikey', 'pubchemCid', 'molecularFormula', 'molecularWeight',
    'iupacName', 'canonicalSmiles', 'substanceType', 'synonyms', 'taxonomy',
    'provenanceSource', 'provenance',
];
let DrugComponentsService = class DrugComponentsService {
    drugComponentRepository;
    constructor(drugComponentRepository) {
        this.drugComponentRepository = drugComponentRepository;
    }
    async list(query) {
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
        return { data: data.map(exports.toDrugComponentType), total };
    }
    async get(id) {
        const item = await this.drugComponentRepository.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (!item)
            throw new common_1.NotFoundException('Drug component not found');
        return (0, exports.toDrugComponentType)(item);
    }
    async create(payload) {
        const duplicate = await this.drugComponentRepository.findOne({
            where: { name: payload.name, deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (duplicate)
            throw new common_1.BadRequestException('Drug component name already exists');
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
        return (0, exports.toDrugComponentType)(saved);
    }
    async update(id, payload) {
        const item = await this.drugComponentRepository.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
        });
        if (!item)
            throw new common_1.NotFoundException('Drug component not found');
        if (payload.name && payload.name !== item.name) {
            const duplicate = await this.drugComponentRepository.findOne({
                where: { name: payload.name, deletedAt: (0, typeorm_2.IsNull)() },
            });
            if (duplicate)
                throw new common_1.BadRequestException('Drug component name already exists');
            item.name = payload.name;
        }
        for (const field of DRUG_COMPONENT_NULLABLE_FIELDS) {
            if (payload[field] !== undefined) {
                item[field] = payload[field] ?? null;
            }
        }
        const saved = await this.drugComponentRepository.save(item);
        return (0, exports.toDrugComponentType)(saved);
    }
    async remove(id) {
        const result = await this.drugComponentRepository.softDelete({ id });
        if (!result.affected)
            throw new common_1.NotFoundException('Drug component not found');
    }
};
exports.DrugComponentsService = DrugComponentsService;
exports.DrugComponentsService = DrugComponentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.DrugComponentEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DrugComponentsService);
//# sourceMappingURL=drug-components.service.js.map