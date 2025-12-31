import { PartialType } from '@nestjs/swagger';
import { CreateAvaleDto } from './create-avale.dto';

export class UpdateAvaleDto extends PartialType(CreateAvaleDto) {}
