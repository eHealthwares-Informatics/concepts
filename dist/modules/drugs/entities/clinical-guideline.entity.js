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
exports.GuidelineDrugLineMatchEntity = exports.GuidelineDrugLineEntity = exports.ClinicalGuidelineEntity = void 0;
const typeorm_1 = require("typeorm");
const generic_drug_entity_1 = require("./generic-drug.entity");
const generic_product_entity_1 = require("./generic-product.entity");
const drug_classification_entity_1 = require("./drug-classification.entity");
const guideline_evidence_entity_1 = require("./guideline-evidence.entity");
let ClinicalGuidelineEntity = class ClinicalGuidelineEntity {
    id;
    slug;
    conditionName;
    guidelineSource;
    introduction;
    clinicalFeatures;
    differentialDiagnoses;
    complications;
    investigations;
    prevention;
    treatment;
    prognosis;
    definitiveTreatment;
    genericDrugs;
    genericProducts;
    drugLines;
    evidence;
    createdAt;
    updatedAt;
    deletedAt;
};
exports.ClinicalGuidelineEntity = ClinicalGuidelineEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ClinicalGuidelineEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', unique: true }),
    __metadata("design:type", String)
], ClinicalGuidelineEntity.prototype, "slug", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], ClinicalGuidelineEntity.prototype, "conditionName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], ClinicalGuidelineEntity.prototype, "guidelineSource", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "introduction", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "clinicalFeatures", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "differentialDiagnoses", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "complications", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "investigations", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "prevention", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "treatment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "prognosis", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'definitive_treatment', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "definitiveTreatment", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => generic_drug_entity_1.GenericDrugEntity, (drug) => drug.guidelines, { lazy: true }),
    (0, typeorm_1.JoinTable)({
        name: 'clinical_guideline_generic_drugs',
        joinColumn: { name: 'guideline_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'generic_drug_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], ClinicalGuidelineEntity.prototype, "genericDrugs", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => generic_product_entity_1.GenericProductEntity, (product) => product.guidelines, { lazy: true }),
    (0, typeorm_1.JoinTable)({
        name: 'clinical_guideline_generic_products',
        joinColumn: { name: 'guideline_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'generic_product_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], ClinicalGuidelineEntity.prototype, "genericProducts", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => GuidelineDrugLineEntity, (line) => line.guideline),
    __metadata("design:type", Array)
], ClinicalGuidelineEntity.prototype, "drugLines", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => guideline_evidence_entity_1.GuidelineEvidenceEntity, (ev) => ev.guideline),
    __metadata("design:type", Array)
], ClinicalGuidelineEntity.prototype, "evidence", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ClinicalGuidelineEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], ClinicalGuidelineEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at', nullable: true }),
    __metadata("design:type", Object)
], ClinicalGuidelineEntity.prototype, "deletedAt", void 0);
exports.ClinicalGuidelineEntity = ClinicalGuidelineEntity = __decorate([
    (0, typeorm_1.Entity)('clinical_guidelines'),
    (0, typeorm_1.Index)(['slug'], { unique: true })
], ClinicalGuidelineEntity);
let GuidelineDrugLineEntity = class GuidelineDrugLineEntity {
    id;
    guidelineId;
    guideline;
    indication;
    rawText;
    genericDrugId;
    genericDrug;
    genericProductId;
    genericProduct;
    regimenRole;
    mappingStatus;
    mappingNote;
    createdAt;
    updatedAt;
    deletedAt;
};
exports.GuidelineDrugLineEntity = GuidelineDrugLineEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], GuidelineDrugLineEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'guideline_id', type: 'uuid' }),
    __metadata("design:type", String)
], GuidelineDrugLineEntity.prototype, "guidelineId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ClinicalGuidelineEntity, (g) => g.drugLines, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'guideline_id' }),
    __metadata("design:type", ClinicalGuidelineEntity)
], GuidelineDrugLineEntity.prototype, "guideline", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "indication", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], GuidelineDrugLineEntity.prototype, "rawText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'generic_drug_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "genericDrugId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => generic_drug_entity_1.GenericDrugEntity, { nullable: true, lazy: true }),
    (0, typeorm_1.JoinColumn)({ name: 'generic_drug_id' }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "genericDrug", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'generic_product_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "genericProductId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => generic_product_entity_1.GenericProductEntity, { nullable: true, lazy: true }),
    (0, typeorm_1.JoinColumn)({ name: 'generic_product_id' }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "genericProduct", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', default: 'OPTIONAL' }),
    __metadata("design:type", String)
], GuidelineDrugLineEntity.prototype, "regimenRole", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'mapping_status', type: 'text', default: 'unmapped' }),
    __metadata("design:type", String)
], GuidelineDrugLineEntity.prototype, "mappingStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "mappingNote", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], GuidelineDrugLineEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], GuidelineDrugLineEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineEntity.prototype, "deletedAt", void 0);
exports.GuidelineDrugLineEntity = GuidelineDrugLineEntity = __decorate([
    (0, typeorm_1.Entity)('clinical_guideline_drug_lines'),
    (0, typeorm_1.Index)(['guidelineId'])
], GuidelineDrugLineEntity);
let GuidelineDrugLineMatchEntity = class GuidelineDrugLineMatchEntity {
    id;
    guidelineSlug;
    conditionName;
    lineId;
    line;
    indication;
    mentionIndex;
    mentionText;
    rawText;
    matchType;
    mappingStatus;
    confidence;
    rationale;
    model;
    nonDrug;
    reviewDecision;
    reviewedBy;
    reviewedAt;
    genericDrugs;
    genericProducts;
    drugClassifications;
    createdAt;
    updatedAt;
    deletedAt;
};
exports.GuidelineDrugLineMatchEntity = GuidelineDrugLineMatchEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], GuidelineDrugLineMatchEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'guideline_slug', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "guidelineSlug", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'condition_name', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "conditionName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'line_id', type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "lineId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => GuidelineDrugLineEntity, { nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'line_id' }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "line", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "indication", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'mention_index', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "mentionIndex", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'mention_text', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "mentionText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'raw_text', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "rawText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'match_type', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "matchType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'mapping_status', type: 'text', default: 'unmapped' }),
    __metadata("design:type", String)
], GuidelineDrugLineMatchEntity.prototype, "mappingStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "confidence", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "rationale", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "model", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'non_drug', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], GuidelineDrugLineMatchEntity.prototype, "nonDrug", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'review_decision', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "reviewDecision", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_by', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "reviewedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "reviewedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => generic_drug_entity_1.GenericDrugEntity, { lazy: true }),
    (0, typeorm_1.JoinTable)({
        name: 'clinical_guideline_drug_line_match_generic_drugs',
        joinColumn: { name: 'match_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'generic_drug_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], GuidelineDrugLineMatchEntity.prototype, "genericDrugs", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => generic_product_entity_1.GenericProductEntity, { lazy: true }),
    (0, typeorm_1.JoinTable)({
        name: 'clinical_guideline_drug_line_match_generic_products',
        joinColumn: { name: 'match_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'generic_product_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], GuidelineDrugLineMatchEntity.prototype, "genericProducts", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => drug_classification_entity_1.DrugClassificationEntity, { lazy: true }),
    (0, typeorm_1.JoinTable)({
        name: 'clinical_guideline_drug_line_match_drug_classifications',
        joinColumn: { name: 'match_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'drug_classification_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], GuidelineDrugLineMatchEntity.prototype, "drugClassifications", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], GuidelineDrugLineMatchEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], GuidelineDrugLineMatchEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at', nullable: true }),
    __metadata("design:type", Object)
], GuidelineDrugLineMatchEntity.prototype, "deletedAt", void 0);
exports.GuidelineDrugLineMatchEntity = GuidelineDrugLineMatchEntity = __decorate([
    (0, typeorm_1.Entity)('clinical_guideline_drug_line_matches'),
    (0, typeorm_1.Index)(['lineId'])
], GuidelineDrugLineMatchEntity);
//# sourceMappingURL=clinical-guideline.entity.js.map