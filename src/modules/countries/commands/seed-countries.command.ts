import { Command, CommandRunner } from "nest-commander";
import { Injectable, Logger } from "@nestjs/common";
import { CountriesSeederService } from "../seeders/countries.seeder";

@Injectable()
@Command({
  name: "seed:countries",
  description: "Seed supported countries and their states/provinces",
})
export class SeedCountriesCommand extends CommandRunner {
  private readonly logger = new Logger(SeedCountriesCommand.name);

  constructor(private readonly countriesSeeder: CountriesSeederService) {
    super();
  }

  async run(): Promise<void> {
    try {
      const result = await this.countriesSeeder.seedCountries();
      this.logger.log(`✓ ${result.message}`);
      this.logger.log(`  Countries created: ${result.stats.countriesCreated}`);
      this.logger.log(`  Countries updated: ${result.stats.countriesUpdated}`);
      this.logger.log(`  States created: ${result.stats.statesCreated}`);
      this.logger.log(`  States updated: ${result.stats.statesUpdated}`);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Country seeding command failed: ${message}`);
      process.exit(1);
    }
  }
}
