import { IsBoolean, IsOptional } from "class-validator";
import { Transform } from 'class-transformer';

export class CreateTarjetaxyDto {

    @IsOptional()
    id: number;

    @IsOptional()
    campo: string;

    @IsOptional()
    x: number;

    @IsOptional()
    y: number;

    @IsOptional()
    @IsBoolean()
    @Transform(({ value }) => value === '1' || value === 1 || value === true)
    activo?: boolean;

    @IsOptional()
    formato: string;

}
