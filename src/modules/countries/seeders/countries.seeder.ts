import { Injectable, Logger, OnApplicationBootstrap } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CountryEntity } from "../entities";
import { StateEntity } from "../../facilities/entities";
import { COUNTRY_SEED_DATA } from "../data/countries.data";

export interface CountriesSeedStats {
  countriesCreated: number;
  countriesUpdated: number;
  statesCreated: number;
  statesUpdated: number;
  skipped: boolean;
}

export interface CountriesSeedResult {
  success: boolean;
  message: string;
  stats: CountriesSeedStats;
}

@Injectable()
export class CountriesSeederService implements OnApplicationBootstrap {
  private readonly logger = new Logger(CountriesSeederService.name);

  constructor(
    @InjectRepository(CountryEntity)
    private readonly countryRepo: Repository<CountryEntity>,
    @InjectRepository(StateEntity)
    private readonly stateRepo: Repository<StateEntity>,
    private readonly configService: ConfigService,
  ) {}

  onApplicationBootstrap() {
    const enabled =
      this.configService
        .get<string>("SEED_COUNTRIES_ON_START", "true")
        .toLowerCase() !== "false";
    if (!enabled) {
      return;
    }
    this.seedCountries().catch((err: unknown) => {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`Country/state seed-on-start failed: ${message}`);
    });
  }

  async seedCountries(): Promise<CountriesSeedResult> {
    const stats: CountriesSeedStats = {
      countriesCreated: 0,
      countriesUpdated: 0,
      statesCreated: 0,
      statesUpdated: 0,
      skipped: false,
    };

    const expectedStates = COUNTRY_SEED_DATA.reduce(
      (sum, country) => sum + country.states.length,
      0,
    );
    const [countryCount, stateCount] = await Promise.all([
      this.countryRepo.count(),
      this.stateRepo.count(),
    ]);
    if (
      countryCount >= COUNTRY_SEED_DATA.length &&
      stateCount >= expectedStates
    ) {
      stats.skipped = true;
      return {
        success: true,
        message: `Countries and states already seeded (${countryCount} countries, ${stateCount} states)`,
        stats,
      };
    }

    for (const countrySeed of COUNTRY_SEED_DATA) {
      let country = await this.countryRepo.findOne({
        where: { code: countrySeed.code },
      });
      if (!country) {
        country = this.countryRepo.create({
          code: countrySeed.code,
          name: countrySeed.name,
        });
        await this.countryRepo.save(country);
        stats.countriesCreated += 1;
      } else if (country.name !== countrySeed.name) {
        country.name = countrySeed.name;
        await this.countryRepo.save(country);
        stats.countriesUpdated += 1;
      }

      for (const stateSeed of countrySeed.states) {
        let state = await this.stateRepo.findOne({
          where: { code: stateSeed.code },
        });
        if (!state) {
          state = this.stateRepo.create({
            code: stateSeed.code,
            name: stateSeed.name,
            countryCode: countrySeed.code,
          });
          await this.stateRepo.save(state);
          stats.statesCreated += 1;
        } else if (
          state.name !== stateSeed.name ||
          state.countryCode !== countrySeed.code
        ) {
          state.name = stateSeed.name;
          state.countryCode = countrySeed.code;
          await this.stateRepo.save(state);
          stats.statesUpdated += 1;
        }
      }
    }

    this.logger.log(
      `Countries seeding ${stats.countriesCreated}/${stats.countriesUpdated} countries, ` +
        `${stats.statesCreated}/${stats.statesUpdated} states`,
    );
    return {
      success: true,
      message: `Seeded ${stats.countriesCreated} countries and ${stats.statesCreated} states`,
      stats,
    };
  }
}
