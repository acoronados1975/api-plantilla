import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsInt, IsNumber, MinLength, MaxLength } from 'class-validator';

export class CreateAvaleDto {
  @ApiProperty({ example: 'Juan' })
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'Pérez' })
  @IsOptional()
  @IsString()
  primer_apellido?: string;

  @ApiProperty({ example: 'García' })
  @IsOptional()
  @IsString()
  segundo_apellido?: string;

  @ApiProperty({ example: '4771234567' })
  @IsNotEmpty()
  @IsString()
  @MinLength(10)
  @MaxLength(10)
  telefono: string;

  @ApiProperty({ example: 'Calle Reforma #123, Col. Centro' })
  @IsOptional()
  @IsString()
  direccion?: string;

  @ApiProperty({ example: 'Hermano' })
  @IsOptional()
  @IsString()
  relacion?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  estatus: number;

  @ApiProperty({ example: 177 })
  @IsInt()
  created_by: number;

  @ApiProperty({ example: 124, description: 'ID del cliente asociado al aval' })
  @IsNotEmpty()
  @IsNumber()
  clienteIdUsuario: number;
}
