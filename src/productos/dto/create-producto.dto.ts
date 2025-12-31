import { double } from "@elastic/elasticsearch/lib/api/types";
import { Type } from "class-transformer";
import { IsOptional, IsArray, ValidateNested } from "class-validator";
import { CreateProductAttributeDto } from "src/dtos";
export class CreateProductoDto {

    id_producto: number;
    id_brand: number;
    id_categoria: number;
    nombre_producto: string;

    @IsOptional()
    descripcion_producto: string

    @IsOptional()
    cantidad_por_unidad: number;
    precio_unitario: double;

    @IsOptional()
    stock: number;

    @IsOptional()
    unidades_orden: number;

    @IsOptional()
    stock_minimo: number;
    estatus: number;
    created_by: number;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateProductAttributeDto)
    productAttribute?: CreateProductAttributeDto[];

}
