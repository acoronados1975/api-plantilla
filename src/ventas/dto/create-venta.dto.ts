import { double } from "@elastic/elasticsearch/lib/api/types";
import { Type } from "class-transformer";
import { IsOptional, IsArray, ValidateNested } from "class-validator";
import { CreateVentaDetalleDto } from "src/dtos";
export class CreateVentaDto {

    id_usuario: number;
    id_vendedor: number;
    fecha: string;
    iva: number;
    
    @IsOptional()
    total: double;

    @IsOptional()
    estatus: number;
    created_by: number;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateVentaDetalleDto)
    ventaDetalle?: CreateVentaDetalleDto[];

}
