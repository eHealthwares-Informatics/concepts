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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuidelineEvidenceEntity = void 0;
const typeorm_1 = require("typeorm");
const clinical_guideline_entity_1 = require("./clinical-guideline.entity");
let GuidelineEvidenceEntity = class GuidelineEvidenceEntity {
    id;
    guidelineId;
    guideline;
    source;
    edition;
    section;
    reviewedBy;
    reviewedAt;
    protocolVersion;
    createdAt;
    updatedAt;
    deletedAt;
};
exports.GuidelineEvidenceEntity = GuidelineEvidenceEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], GuidelineEvidenceEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'guideline_id', type: 'uuid' }),
    __metadata("design:type", String)
], GuidelineEvidenceEntity.prototype, "guidelineId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => clinical_guideline_entity_1.ClinicalGuidelineEntity, (g) => g.evidence, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'guideline_id' }),
    __metadata("design:type", clinical_guideline_entity_1.ClinicalGuidelineEntity)
], GuidelineEvidenceEntity.prototype, "guideline", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], GuidelineEvidenceEntity.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], GuidelineEvidenceEntity.prototype, "edition", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineEvidenceEntity.prototype, "section", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_by', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineEvidenceEntity.prototype, "reviewedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], GuidelineEvidenceEntity.prototype, "reviewedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'protocol_version', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineEvidenceEntity.prototype, "protocolVersion", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], GuidelineEvidenceEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], GuidelineEvidenceEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at', nullable: true }),
    __metadata("design:type", Object)
], GuidelineEvidenceEntity.prototype, "deletedAt", void 0);
exports.GuidelineEvidenceEntity = GuidelineEvidenceEntity = __decorate([
    (0, typeorm_1.Entity)('clinical_guideline_evidence'),
    (0, typeorm_1.Index)(['guidelineId'])
], GuidelineEvidenceEntity);
//# sourceMappingURL=guideline-evidence.entity.js.map