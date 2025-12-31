import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsEnum, IsString, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { TipoConcepto } from '../entities/venta-conceptos.entity';

export class CreateVentaConceptoDto {
    @ApiProperty({ example: 1 })
    @IsNotEmpty()
    @Type(() => Number)
    @IsNumber()
    readonly id_venta: number;

    @ApiProperty({ example: TipoConcepto.CARGO, enum: TipoConcepto })
    @IsNotEmpty()
    @IsEnum(TipoConcepto)
    readonly tipo: TipoConcepto;

    @ApiProperty({ example: 150.5 })
    @IsNotEmpty()
    @Type(() => Number)
    @IsNumber()
    readonly monto: number;

    @ApiProperty({ example: 'Cargo por envío', required: false })
    @IsOptional()
    @IsString()
    readonly descripcion?: string;

    @IsOptional()
    @IsDateString()
    readonly concepto_date?: string;

    @IsOptional()
    @IsNumber()
    readonly created_by?: number;


}
