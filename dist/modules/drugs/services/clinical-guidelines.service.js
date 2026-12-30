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
exports.ClinicalGuidelinesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../entities");
function toDto(g) {
    return {
        id: g.id,
        slug: g.slug,
        conditionName: g.conditionName,
        guidelineSource: g.guidelineSource,
        introduction: g.introduction,
        clinicalFeatures: g.clinicalFeatures,
        differentialDiagnoses: g.differentialDiagnoses ?? [],
        complications: g.complications ?? [],
        investigations: g.investigations ?? [],
        prevention: g.prevention ?? [],
        treatment: g.treatment,
        prognosis: g.prognosis,
        definitiveTreatment: g.definitiveTreatment,
    };
}
let ClinicalGuidelinesService = class ClinicalGuidelinesService {
    repo;
    linesRepo;
    constructor(repo, linesRepo) {
        this.repo = repo;
        this.linesRepo = linesRepo;
    }
    async list(query) {
        const qb = this.repo
            .createQueryBuilder('cg')
            .where('cg.deleted_at IS NULL')
            .orderBy(`cg.${query.sortBy ?? 'condition_name'}`, query.sortOrder === 'desc' ? 'DESC' : 'ASC')
            .skip(query.offset ?? 0)
            .take(Math.min(query.limit ?? 50, 200));
        if (query.search) {
            qb.andWhere('(cg.condition_name ILIKE :s OR cg.slug ILIKE :s OR cg.introduction ILIKE :s)', {
                s: `%${query.search}%`,
            });
        }
        const [data, total] = await qb.getManyAndCount();
        return { data: data.map(toDto), meta: { total } };
    }
    async getBySlug(slug) {
        const item = await this.repo.findOne({ where: { slug, deletedAt: (0, typeorm_2.IsNull)() } });
        if (!item)
            throw new common_1.NotFoundException('Clinical guideline not found');
        return toDto(item);
    }
    async get(id) {
        const item = await this.repo.findOne({ where: { id, deletedAt: (0, typeorm_2.IsNull)() } });
        if (!item)
            throw new common_1.NotFoundException('Clinical guideline not found');
        return toDto(item);
    }
    async drugLinesForGuideline(guidelineId) {
        const existing = await this.repo.findOne({ where: { id: guidelineId, deletedAt: (0, typeorm_2.IsNull)() } });
        if (!existing)
            throw new common_1.NotFoundException('Clinical guideline not found');
        const lines = await this.linesRepo.find({ where: { guidelineId, deletedAt: (0, typeorm_2.IsNull)() } });
        return lines.map((l) => ({
            id: l.id,
            indication: l.indication,
            rawText: l.rawText,
            genericDrugId: l.genericDrugId,
            genericProductId: l.genericProductId,
            regimenRole: l.regimenRole,
            mappingStatus: l.mappingStatus,
            mappingNote: l.mappingNote,
        }));
    }
    async guidelinesForGenericDrugs(genericDrugIds) {
        if (!genericDrugIds.length)
            return [];
        const rows = await this.repo
            .createQueryBuilder('cg')
            .innerJoin('cg.drugLines', 'line', 'line.generic_drug_id IN (:...ids)', { ids: genericDrugIds })
            .where('line.deleted_at IS NULL')
            .andWhere('cg.deleted_at IS NULL')
            .getMany();
        return [...new Map(rows.map((row) => [row.id, row])).values()].map(toDto);
    }
    async genericDrugsForGuideline(guidelineId) {
        const existing = await this.repo.findOne({ where: { id: guidelineId, deletedAt: (0, typeorm_2.IsNull)() } });
        if (!existing)
            throw new common_1.NotFoundException('Clinical guideline not found');
        const lines = await this.linesRepo
            .createQueryBuilder('line')
            .innerJoin('line.genericDrug', 'drug')
            .select('drug.id', 'id')
            .addSelect('drug.code', 'code')
            .addSelect('drug.name', 'name')
            .where('line.guideline_id = :guidelineId', { guidelineId })
            .andWhere('line.generic_drug_id IS NOT NULL')
            .andWhere('line.deleted_at IS NULL')
            .getRawMany();
        return [...new Map(lines.map((drug) => [drug.id, drug])).values()];
    }
};
exports.ClinicalGuidelinesService = ClinicalGuidelinesService;
exports.ClinicalGuidelinesService = ClinicalGuidelinesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.ClinicalGuidelineEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.GuidelineDrugLineEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ClinicalGuidelinesService);
//# sourceMappingURL=clinical-guidelines.service.js.map