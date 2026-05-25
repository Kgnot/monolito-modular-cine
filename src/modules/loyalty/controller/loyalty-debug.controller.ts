import { Controller, Get, Inject } from '@nestjs/common';
import { GeoDatasourceService } from '../../../database/geo-datasource.service';
import { City } from '../../../database/region';

@Controller('loyalty/debug')
export class LoyaltyDebugController {
  constructor(@Inject(GeoDatasourceService) private readonly geoDs: GeoDatasourceService) {}

  @Get('cities')
  async getCities(): Promise<unknown> {
    const qr = await this.geoDs.createQueryRunner(City.CENTRAL);
    try {
      const cityTables = await qr.query(
        "select table_name from information_schema.tables where table_schema='public' and table_name like '%city%';",
      );

      let cityRows: unknown[] = [];
      try {
        cityRows = await qr.query('select * from city order by 1;');
      } catch {
        cityRows = [];
      }

      return {
        cityTables,
        cityRows,
      };
    } finally {
      await qr.release();
    }
  }
}
