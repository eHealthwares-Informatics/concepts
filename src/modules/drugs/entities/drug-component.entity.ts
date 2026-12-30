import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { PharmaceuticsEntity } from './pharmaceutics.entity';
import { GenericDrugEntity } from './generic-drug.entity';
import { GenericProductEntity } from './generic-product.entity';

@Entity('drug_components')
export class DrugComponentEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'text' })
  name!: string;

  /** FDA UNII identifier for the active ingredient. */
  @Column({ type: 'text', nullable: true })
  unii!: string | null;

  /** CAS Registry Number. */
  @Column({ type: 'text', nullable: true })
  cas!: string | null;

  /** Standard InChIKey. */
  @Column({ type: 'text', nullable: true })
  inchikey!: string | null;

  /** PubChem compound identifier. */
  @Column({ name: 'pubchem_cid', type: 'text', nullable: true })
  pubchemCid!: string | null;

  @Column({ name: 'molecular_formula', type: 'text', nullable: true })
  molecularFormula!: string | null;

  @Column({ name: 'molecular_weight', type: 'text', nullable: true })
  molecularWeight!: string | null;

  @Column({ name: 'iupac_name', type: 'text', nullable: true })
  iupacName!: string | null;

  @Column({ name: 'canonical_smiles', type: 'text', nullable: true })
  canonicalSmiles!: string | null;

  /** Substance type (chemical, protein, mixture, botanical_extract, etc.). */
  @Column({ name: 'substance_type', type: 'text', nullable: true })
  substanceType!: string | null;

  /** Alternate ingredient names. */
  @Column({ type: 'simple-json', nullable: true })
  synonyms!: string[] | null;

  @Column({ type: 'simple-json', nullable: true })
  taxonomy!: Record<string, unknown> | null;

  @Column({ name: 'provenance_source', type: 'simple-json', nullable: true })
  provenanceSource!: string[] | null;

  /** Structured provenance references / verification metadata. */
  @Column({ type: 'simple-json', nullable: true })
  provenance!: Record<string, unknown> | null;

  @ManyToMany(() => PharmaceuticsEntity, (pharmaceutics) => pharmaceutics.drugComponents)
  pharmaceutics!: PharmaceuticsEntity[];

  @ManyToMany(() => GenericDrugEntity, (genericDrug) => genericDrug.ingredients)
  genericDrugs!: GenericDrugEntity[];

  @ManyToMany(() => GenericProductEntity, (genericProduct) => genericProduct.components)
  genericProducts!: GenericProductEntity[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt!: Date | null;
}
