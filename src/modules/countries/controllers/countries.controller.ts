import { Controller, Get, Param } from "@nestjs/common";
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from "@nestjs/swagger";
import { CountriesService } from "../services/countries.service";
import { CountryEntity } from "../entities";

@ApiTags("Countries")
@Controller("v1/countries")
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  @ApiOperation({
    summary: "List supported countries",
    description:
      "Countries available for clinician practice, residence and licensing.",
  })
  @ApiResponse({
    status: 200,
    description: "Array of countries",
    type: [CountryEntity],
  })
  async list() {
    return { data: await this.countriesService.list() };
  }

  @Get(":code")
  @ApiOperation({ summary: "Get a country by ISO alpha-2 code" })
  @ApiParam({ name: "code", example: "NG" })
  async get(@Param("code") code: string) {
    return { data: await this.countriesService.getByCode(code) };
  }

  @Get(":code/states")
  @ApiOperation({
    summary: "List states/provinces for a country",
    description:
      "First-level administrative divisions (states, provinces, regions, counties).",
  })
  @ApiParam({ name: "code", example: "NG" })
  async states(@Param("code") code: string) {
    return { data: await this.countriesService.statesForCountry(code) };
  }
}
