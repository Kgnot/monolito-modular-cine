import { Module } from '@nestjs/common';
import { SharedKernelModule } from './shared-kernel.module';

/**
 * CoreModule: Central point for shared infrastructure
 * * And register sharedKernelModule once and export EVENT_BUS globally
 */
@Module({
  imports: [SharedKernelModule.register('inmemory')],
  exports: [SharedKernelModule],
})
export class CoreModule {}

