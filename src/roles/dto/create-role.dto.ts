// create-role.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber, IsArray } from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({ example: 'Administrador', description: 'Nombre del rol' })
  @IsString()
  @IsNotEmpty()
  nombre_rol: string;

  @ApiProperty({ example: 'Rol con acceso completo', description: 'Descripción del rol' })
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiProperty({ example: 1, description: 'Estatus del rol (1 activo, 0 inactivo)' })
  @IsNumber()
  @IsOptional()
  estatus?: number;

  @ApiProperty({ example: 1, description: 'ID del usuario que crea el rol' })
  @IsNumber()
  @IsOptional()
  created_by?: number;

  @ApiProperty({ example: 2, description: 'ID del usuario que actualiza el rol' })
  @IsNumber()
  @IsOptional()
  update_by?: number;

  @ApiProperty({
    example: [1, 2, 3],
    description: 'Lista de IDs de permisos asociados al rol',
    type: [Number],
  })
  @IsArray()
  @IsOptional()
  permisos?: number[];
}
