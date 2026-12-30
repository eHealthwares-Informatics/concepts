import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { GenericProductEntity } from './generic-product.entity';
import { DrugClassificationEntity } from './drug-classification.entity';
import { ClinicalGuidelineEntity } from './clinical-guideline.entity';
import { DrugComponentEntity } from './drug-component.entity';

/**
 * Generic drug entity — the active generic (GN-xxxxx from genericDrugs.csv).
 *
 * One generic drug can have MANY generic products (strengths/forms); each
 * GenericProductEntity links back via its genericDrug relation.
 */
@Entity('generic_drugs')
export class GenericDrugEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** Business key (GN-xxxxx from genericDrugs.csv). */
  @Column({ type: 'text', unique: true })
  code!: string;

  /** Generic name (INN or combination). */
  @Column({ type: 'text' })
  name!: string;

  /** ATC code (genericDrugs.csv emdex_code, which stores ATC codes). */
  @Column({ name: 'atc_code', type: 'text', nullable: true })
  atcCode!: string | null;

  /** Origin ('' = NDF, 'EMDEx/GP crosswalk mint', 'user/manual', ...). */
  @Column({ type: 'text', nullable: true })
  source!: string | null;

  /** Canonical profile category: plants, minerals, other, biologics, vaccines, oils_animals, others. */
  @Column({ name: 'profile_type', type: 'text', nullable: true })
  profileType!: string | null;

  /** Source references supporting this generic record. */
  @Column({ name: 'provenance_source', type: 'simple-json', nullable: true })
  provenanceSource!: string[] | null;

  @OneToMany(() => GenericProductEntity, (gp) => gp.genericDrug)
  genericProducts!: GenericProductEntity[];

  /** Active ingredients / components (Many-to-Many via generic_drug_components). */
  @ManyToMany(() => DrugComponentEntity, (dc) => dc.genericDrugs)
  @JoinTable({
    name: 'generic_drug_components',
    joinColumn: { name: 'generic_drug_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'drug_component_id', referencedColumnName: 'id' },
  })
  ingredients!: DrugComponentEntity[];

  /** All source classifications (NDF, EMDEx and external schemes) via the join table. */
  @ManyToMany(() => DrugClassificationEntity, (c) => c.genericDrugs)
  @JoinTable({
    name: 'generic_drug_classifications',
    joinColumn: { name: 'generic_drug_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'drug_classification_id', referencedColumnName: 'id' },
  })
  classifications!: DrugClassificationEntity[];

  /** Guidelines (e.g. NSTG 2022 conditions) whose regimens reference this GN. */
  @ManyToMany(() => ClinicalGuidelineEntity, (g) => g.genericDrugs, { lazy: true })
  guidelines!: ClinicalGuidelineEntity[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt!: Date | null;
}
