import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { ApiProperty } from "@nestjs/swagger";

@Entity("countries")
export class CountryEntity {
  @PrimaryGeneratedColumn("uuid")
  @ApiProperty({ description: "Unique identifier" })
  id!: string;

  @Column("varchar", { length: 10, unique: true })
  @ApiProperty({
    description: "ISO 3166-1 alpha-2 country code",
    example: "NG",
  })
  code!: string;

  @Column("varchar", { length: 255 })
  @ApiProperty({ description: "Country name", example: "Nigeria" })
  name!: string;

  @CreateDateColumn()
  @ApiProperty({ description: "Created timestamp" })
  createdAt!: Date;

  @UpdateDateColumn()
  @ApiProperty({ description: "Updated timestamp" })
  updatedAt!: Date;
}
