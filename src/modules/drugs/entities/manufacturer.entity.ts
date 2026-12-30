import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { GenericProductEntity } from './generic-product.entity';

/**
 * Manufacturer entity — represents a pharmaceutical company.
 *
 * Sourced from EMDEx manufacturer index (139 companies) and formulary brand
 * mappings. Each manufacturer may produce multiple generic products.
 *
 * Fields capture contact info extracted from EMDEx (phone, email, website,
 * address) as structured columns.
 */
@Entity('manufacturers')
export class ManufacturerEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** Business key (e.g. "MFR-GSK", "MFR-PFIZER"). */
  @Column({ type: 'text', unique: true })
  code!: string;

  /** Official company name — "GlaxoSmithKline", "Pfizer", etc. */
  @Column({ type: 'text' })
  name!: string;

  /** Country of origin / headquarters. */
  @Column({ type: 'text', nullable: true })
  country!: string | null;

  /** Phone numbers (pipe-separated if multiple). */
  @Column({ type: 'text', nullable: true })
  phone!: string | null;

  /** Primary email contact. */
  @Column({ type: 'text', nullable: true })
  email!: string | null;

  /** Company website URL. */
  @Column({ type: 'text', nullable: true })
  website!: string | null;

  /** Physical address (street, city, state). */
  @Column({ type: 'text', nullable: true })
  address!: string | null;

  /** Canonical manufacturer normalization / provenance metadata. */
  @Column({ name: 'normalized_name', type: 'text', nullable: true })
  normalizedName!: string | null;

  @Column({ type: 'simple-json', nullable: true })
  aliases!: string[] | null;

  @Column({ name: 'applicant_ids', type: 'simple-json', nullable: true })
  applicantIds!: string[] | null;

  @Column({ name: 'manufacturer_ids', type: 'simple-json', nullable: true })
  manufacturerIds!: string[] | null;

  @Column({ name: 'merged_codes', type: 'simple-json', nullable: true })
  mergedCodes!: string[] | null;

  @Column({ name: 'n_products', type: 'integer', nullable: true })
  nProducts!: number | null;

  @Column({ name: 'is_manufacturer', type: 'boolean', nullable: true })
  isManufacturer!: boolean | null;

  @Column({ name: 'is_applicant', type: 'boolean', nullable: true })
  isApplicant!: boolean | null;

  @Column({ name: 'nafdac_sources', type: 'text', nullable: true })
  nafdacSources!: string | null;

  @Column({ name: 'seed_code', type: 'text', nullable: true })
  seedCode!: string | null;

  @Column({ name: 'seed_name', type: 'text', nullable: true })
  seedName!: string | null;

  @Column({ name: 'seed_match_method', type: 'text', nullable: true })
  seedMatchMethod!: string | null;

  @Column({ type: 'simple-json', nullable: true })
  distributor!: string[] | null;

  @Column({ type: 'simple-json', nullable: true })
  sources!: string[] | null;

  // ── Relations ──────────────────────────────────────────────────────────

  @OneToMany(() => GenericProductEntity, (gp) => gp.manufacturer)
  genericProducts!: GenericProductEntity[];

  // ── Timestamps ─────────────────────────────────────────────────────────

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt!: Date | null;
}
