import { IsOptional } from "class-validator";

export class CreateVentaDetalleDto {

    id_detalle: number; 
	id_venta: number; 
    id_producto: number; 
    cantidad: number; 
    precio_unitario: number; 

    @IsOptional()
    descuento: number; 
    
	created_by: number;

}
