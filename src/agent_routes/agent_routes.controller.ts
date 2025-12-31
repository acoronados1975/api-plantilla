import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AgentRoutesService } from './agent_routes.service';
import { CreateAgentRouteDto, UpdateAgentRouteDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('agent-routes')
export class AgentRoutesController {
  constructor(private readonly agentRoutesService: AgentRoutesService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createAgentRouteDto: CreateAgentRouteDto) {
    return this.agentRoutesService.create(createAgentRouteDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.agentRoutesService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.agentRoutesService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAgentRouteDto: UpdateAgentRouteDto) {
    return this.agentRoutesService.update(+id, updateAgentRouteDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.agentRoutesService.remove(+id);
  }
}
