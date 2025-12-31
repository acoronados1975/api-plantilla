import { IsNotEmpty, IsNumber, IsOptional, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class SelectUsuariosDto {
  @ApiProperty({ example: 'Nombre del usuario' })
  @IsNotEmpty()
  @IsString()
  @Expose()
  readonly nombre: string;

  @ApiProperty({ example: 'Primer apellido del usuario' })
  @IsOptional()
  @IsString()
  @Expose()
  readonly primer_apellido?: string;

  @ApiProperty({ example: 'Segundo apellido del usuario' })
  @IsOptional()
  @IsString()
  @Expose()
  readonly segundo_apellido?: string;

  @ApiProperty({ example: 'Email del usuario' })
  @IsOptional()
  @IsString()
  @Expose()
  readonly email?: string;

  @ApiProperty({ example: 'No. teléfono' })
  @IsOptional()
  @IsString()
  @Expose()
  readonly phoneNumber?: string;

  @ApiProperty({ example: 'Llave foránea del avatar.' })
  @IsOptional()
  @IsNumber()
  @Expose()
  readonly avatarId?: number;

  @ApiProperty({ example: 'Estatus del usuario: 1 Activo, 0 Inactivo.' })
  @IsNotEmpty()
  @IsNumber()
  @Expose()
  readonly id_estatus: number;

  @ApiProperty({ example: 'ID del usuario que agrega el registro.' })
  @IsOptional()
  @IsNumber()
  @Expose()
  readonly created_by?: number;
}