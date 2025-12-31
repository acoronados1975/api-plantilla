import { Transform, Type } from "class-transformer";
import { IsArray, IsNumber, IsOptional } from "class-validator";

export class FiltroPagosDiferidosDto {
  @IsOptional()
  @Transform(({ value }) => (Array.isArray(value) ? value : [value]))
  @IsArray()
  @IsNumber({}, { each: true })
  @Type(() => Number)
  estatus?: number[];

}