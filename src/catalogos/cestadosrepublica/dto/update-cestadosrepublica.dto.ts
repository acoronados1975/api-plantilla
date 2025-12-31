import { PartialType } from '@nestjs/swagger';
import { CreateCestadosrepublicaDto } from './create-cestadosrepublica.dto';

export class UpdateCestadosrepublicaDto extends PartialType(CreateCestadosrepublicaDto) {}
