import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

export class CreateUsuarioDto {
  @ApiProperty({ example: 'Juan' })
  @IsNotEmpty()
  @IsString()
  readonly nombre: string;

  @ApiProperty({ example: 'Pérez' })
  @IsNotEmpty()
  @IsString()
  readonly primer_apellido: string;

  @ApiProperty({ example: 'Gómez', required: false })
  @IsOptional()
  @IsString()
  readonly segundo_apellido?: string;

  @ApiProperty({ example: 'juan.perez@example.com' })
  @IsEmail()
  readonly email: string;

  @ApiProperty({ example: '********', required: false })
  @IsOptional()
  @IsString()
  readonly password?: string;

  @ApiProperty({ example: '1234567890', required: false })
  @IsOptional()
  @IsString()
  readonly phoneNumber?: string;

  @ApiProperty({ example: 1, description: 'ID avatar', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly avatarId?: number;

  @ApiProperty({ example: 1, description: 'Estatus del usuario (1 activo)' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly id_estatus?: number = 1;

  @ApiProperty({ example: 'XAXX010101000', required: false })
  @IsOptional()
  @IsString()
  readonly rfc?: string;

  @ApiProperty({ example: 'CURP123456HDFABC09', required: false })
  @IsOptional()
  @IsString()
  readonly curp?: string;

  @ApiProperty({ example: 9, description: 'ID Estado', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly cest_id?: number;

  @ApiProperty({ example: 123, description: 'ID Municipio', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly cmun_id?: number;

  @ApiProperty({ example: 45, description: 'ID Colonia', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly colo_id?: number;

  @ApiProperty({ example: 'Calle Falsa 123', required: false })
  @IsOptional()
  @IsString()
  readonly domicilio?: string;

  @ApiProperty({ example: '1', required: false })
  @IsOptional()
  @IsString()
  readonly numero_int?: string;

  @ApiProperty({ example: '2', required: false })
  @IsOptional()
  @IsString()
  readonly numero_ext?: string;

  @ApiProperty({ example: '12345', required: false })
  @IsOptional()
  @IsString()
  readonly cp?: string;

  @ApiProperty({ example: '5555555555', required: false })
  @IsOptional()
  @IsString()
  readonly telefono?: string;

  @ApiProperty({ example: '5555555555', required: false })
  @IsOptional()
  @IsString()
  readonly whatsapp?: string;

  @ApiProperty({ example: 'ADMIN', required: false })
  @IsOptional()
  @IsString()
  readonly perfil?: string;

  @ApiProperty({ example: 2, description: 'Rol del usuario', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly id_rol?: number;

  @ApiProperty({ example: 1, description: 'Usuario que creó el registro', required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly created_by?: number;
}
