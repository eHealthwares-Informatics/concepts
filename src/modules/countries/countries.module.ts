import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CountryEntity } from "./entities";
import { StateEntity } from "../facilities/entities";
import { CountriesService } from "./services/countries.service";
import { CountriesController } from "./controllers/countries.controller";
import { CountriesSeederService } from "./seeders/countries.seeder";
import { SeedCountriesCommand } from "./commands/seed-countries.command";

@Module({
  imports: [TypeOrmModule.forFeature([CountryEntity, StateEntity])],
  controllers: [CountriesController],
  providers: [CountriesService, CountriesSeederService, SeedCountriesCommand],
  exports: [CountriesService, CountriesSeederService, TypeOrmModule],
})
export class CountriesModule {}
