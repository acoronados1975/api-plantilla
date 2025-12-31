import { PartialType } from '@nestjs/swagger';
import { CreateTarjetaxyDto } from './create-tarjetaxy.dto';

export class UpdateTarjetaxyDto extends PartialType(CreateTarjetaxyDto) {}
