import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PostgresListenerService } from './postgres-listener.service';

@Module({
  imports: [HttpModule],
  providers: [PostgresListenerService],
  exports: [PostgresListenerService]
})
export class PostgresListenerModule {}
