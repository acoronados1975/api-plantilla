import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateVentaConceptoDto } from './create-ventaconcepto.dto';
import { IsOptional, IsNumber } from 'class-validator';

export class UpdateVentaConceptoDto extends PartialType(CreateVentaConceptoDto) {

    @ApiProperty({ example: 12, required: false })
    @IsOptional()
    @IsNumber()
    readonly updated_by?: number;

}
