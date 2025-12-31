import { PartialType } from '@nestjs/swagger';
import { CreateCmunicipioDto } from './create-cmunicipio.dto';

export class UpdateCmunicipioDto extends PartialType(CreateCmunicipioDto) {}
