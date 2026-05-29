import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthTestController {
  @Get('/nr-test')
  test() {
    return { ok: true };
  }
}
