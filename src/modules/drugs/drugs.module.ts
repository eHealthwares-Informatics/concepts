import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DrugComponentsController } from './controllers/drug-components.controller';
import { GenericProductsController } from './controllers/generic-products.controller';
import { GenericDrugsController } from './controllers/generic-drugs.controller';
import { PharmaceuticsController } from './controllers/pharmaceutics.controller';
import { FormulationsController } from './controllers/formulations.controller';
import { DosageFormsController } from './controllers/dosage-forms.controller';
import { ManufacturersController } from './controllers/manufacturers.controller';
import { DrugClassificationsController } from './controllers/drug-classifications.controller';
import {
  DrugComponentEntity,
  GenericProductEntity,
  GenericDrugEntity,
  DrugClassificationEntity,
  PharmaceuticsEntity,
  FormulationEntity,
  DosageFormEntity,
  ManufacturerEntity,
} from './entities';
import { DrugComponentsService } from './services/drug-components.service';
import { GenericProductsService } from './services/generic-products.service';
import { GenericDrugsService } from './services/generic-drugs.service';
import { PharmaceuticsService } from './services/pharmaceutics.service';
import { FormulationsService } from './services/formulations.service';
import { DosageFormsService } from './services/dosage-forms.service';
import { ManufacturersService } from './services/manufacturers.service';
import { DrugClassificationsService } from './services/drug-classifications.service';
import { ClinicalGuidelinesService } from './services/clinical-guidelines.service';
import { ClinicalGuidelinesController } from './controllers/clinical-guidelines.controller';
import { ClinicalGuidelineEntity, GuidelineDrugLineEntity, GuidelineDrugLineMatchEntity, GuidelineEvidenceEntity } from './entities';
import { DrugSeederService } from './seeders/drug.seeder';
import { SeedDrugCommand } from './commands/seed-drug.command';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PharmaceuticsEntity,
      DrugComponentEntity,
      GenericProductEntity,
      GenericDrugEntity,
      DrugClassificationEntity,
      FormulationEntity,
      DosageFormEntity,
      ManufacturerEntity,
      ClinicalGuidelineEntity,
      GuidelineDrugLineEntity,
      GuidelineDrugLineMatchEntity,
      GuidelineEvidenceEntity,
    ]),
  ],
  controllers: [
    PharmaceuticsController,
    DrugComponentsController,
    GenericProductsController,
    GenericDrugsController,
    FormulationsController,
    DosageFormsController,
    ManufacturersController,
    DrugClassificationsController,
    ClinicalGuidelinesController,
  ],
  providers: [
    PharmaceuticsService,
    DrugComponentsService,
    GenericProductsService,
    GenericDrugsService,
    FormulationsService,
    DosageFormsService,
    ManufacturersService,
    DrugClassificationsService,
    ClinicalGuidelinesService,
    DrugSeederService,
    SeedDrugCommand,
  ],
  exports: [
    PharmaceuticsService,
    DrugComponentsService,
    GenericProductsService,
    GenericDrugsService,
    FormulationsService,
    DosageFormsService,
    ManufacturersService,
    DrugClassificationsService,
    ClinicalGuidelinesService,
    DrugSeederService,
  ],
})
export class DrugsModule {}
