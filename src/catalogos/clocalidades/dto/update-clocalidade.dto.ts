import { PartialType } from '@nestjs/swagger';
import { CreateClocalidadeDto } from './create-clocalidade.dto';

export class UpdateClocalidadeDto extends PartialType(CreateClocalidadeDto) {}
