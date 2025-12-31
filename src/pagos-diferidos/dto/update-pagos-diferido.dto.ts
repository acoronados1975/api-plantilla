import { PartialType } from '@nestjs/swagger';
import { CreatePagosDiferidoDto } from './create-pagos-diferido.dto';

export class UpdatePagosDiferidoDto extends PartialType(CreatePagosDiferidoDto) {}
