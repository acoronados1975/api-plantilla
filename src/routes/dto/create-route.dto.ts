import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsInt,
  IsArray,
  ArrayNotEmpty,
  IsNumber,
  Min,
} from 'class-validator';

export class CreateRouteDto {
  @ApiProperty({
    example: 'Mi Nueva Ruta',
    description: 'Nombre descriptivo de la ruta.',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la ruta no puede estar vacío.' })
  nombre: string;

  @ApiPropertyOptional({
    example: 'Esta es una descripción detallada de la ruta.',
    description: 'Descripción opcional de la ruta.',
  })
  @IsString()
  @IsOptional()
  descripcion?: string; // Es opcional porque en la entidad es nullable

  @ApiProperty({
    example: 12,
    description: 'ID del centro de estatus (cest_id) asociado a la ruta.',
  })
  @IsInt()
  @Min(1) // Asumiendo que los IDs son positivos
  cest_id: number;

  @IsString()
  @IsOptional()
  efe_key?: string;

  @IsString()
  @IsOptional()
  catalog_key?: string;

  @ApiProperty({
    example: 2830,
    description: 'ID del municipio (cmun_id) asociado a la ruta.',
  })
  @IsInt()
  @Min(1) // Asumiendo que los IDs son positivos
  cmun_id: number;

  @ApiProperty({
    example: [76589, 76600, 77798],
    description: 'Lista de IDs de colonias (colo_id) asociadas a esta ruta.',
  })
  @IsArray()
  @ArrayNotEmpty({ message: 'Debe especificar al menos una colonia.' })
  @IsNumber({}, { each: true, message: 'Cada elemento en colonias debe ser un número entero.' })
  @IsInt({ each: true, message: 'Cada ID de colonia debe ser un número entero.' })
  @Min(1, { each: true, message: 'Cada ID de colonia debe ser un número positivo.' })
  colonias: number[];

  @ApiPropertyOptional({
    example: 13,
    description: 'ID del usuario que crea el registro. Opcional.',
  })
  @IsInt()
  @IsOptional()
  @Min(1)
  created_by?: number; // Es opcional porque en la entidad es nullable

  @ApiPropertyOptional({
    example: 13,
    description: 'ID del usuario que actualiza el registro. Opcional.',
  })
  @IsInt()
  @IsOptional()
  @Min(1)
  update_by?: number; // Es opcional porque en la entidad es nullable
}