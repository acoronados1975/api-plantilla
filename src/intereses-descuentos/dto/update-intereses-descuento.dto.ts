import { PartialType } from '@nestjs/swagger';
import { CreateInteresesDescuentoDto } from './create-intereses-descuento.dto';

export class UpdateInteresesDescuentoDto extends PartialType(CreateInteresesDescuentoDto) {}
