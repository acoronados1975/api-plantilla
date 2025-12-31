import { PartialType } from '@nestjs/swagger';
import { CreateCcoloniaDto } from './create-ccolonia.dto';

export class UpdateCcoloniaDto extends PartialType(CreateCcoloniaDto) {}
