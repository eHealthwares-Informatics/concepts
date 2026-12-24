import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CountryEntity } from "../entities";
import { StateEntity } from "../../facilities/entities";

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(CountryEntity)
    private readonly countryRepo: Repository<CountryEntity>,
    @InjectRepository(StateEntity)
    private readonly stateRepo: Repository<StateEntity>,
  ) {}

  async list() {
    return this.countryRepo.find({ order: { name: "ASC" } });
  }

  async getByCode(code: string) {
    const country = await this.countryRepo.findOne({
      where: { code: code.toUpperCase() },
    });
    if (!country) {
      throw new NotFoundException(`Country not found: ${code}`);
    }
    return country;
  }

  async statesForCountry(code: string) {
    const country = await this.getByCode(code);
    return this.stateRepo.find({
      where: { countryCode: country.code },
      order: { name: "ASC" },
    });
  }
}
