import { PartialType } from '@nestjs/swagger';
import { CreateAgentRouteDto } from './create-agent_route.dto';

export class UpdateAgentRouteDto extends PartialType(CreateAgentRouteDto) {}
