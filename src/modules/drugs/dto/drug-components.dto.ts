import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsInt, IsObject, IsOptional, IsString, Max, Min } from 'class-validator';

export class ListDrugComponentsDto {
  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  get offset(): number {
    return ((this.page ?? 1) - 1) * (this.limit ?? 20);
  }
}

export class CreateDrugComponentDto {
  @ApiProperty()
  @IsString()
  name!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  unii?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  cas?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  inchikey?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  pubchemCid?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  molecularFormula?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  molecularWeight?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  iupacName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  canonicalSmiles?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  substanceType?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  synonyms?: string[];

  @ApiPropertyOptional({ type: Object })
  @IsOptional()
  @IsObject()
  taxonomy?: Record<string, unknown>;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  provenanceSource?: string[];

  @ApiPropertyOptional({ type: Object })
  @IsOptional()
  @IsObject()
  provenance?: Record<string, unknown>;
}

export class UpdateDrugComponentDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  unii?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  cas?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  inchikey?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  pubchemCid?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  molecularFormula?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  molecularWeight?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  iupacName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  canonicalSmiles?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  substanceType?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  synonyms?: string[];

  @ApiPropertyOptional({ type: Object })
  @IsOptional()
  @IsObject()
  taxonomy?: Record<string, unknown>;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  provenanceSource?: string[];

  @ApiPropertyOptional({ type: Object })
  @IsOptional()
  @IsObject()
  provenance?: Record<string, unknown>;
}
