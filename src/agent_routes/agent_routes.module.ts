import { Module } from '@nestjs/common';
import { AgentRoutesService } from './agent_routes.service';
import { AgentRoutesController } from './agent_routes.controller';
import AgentRoute from './entities/agent_route.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([AgentRoute])],
  controllers: [AgentRoutesController],
  providers: [AgentRoutesService],
  exports: [AgentRoutesService]
})
export class AgentRoutesModule {}
