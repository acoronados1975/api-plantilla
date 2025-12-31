import { ApiProperty } from '@nestjs/swagger';

export class CreateProductImageDto {
  @ApiProperty({ type: 'number' })
  id_producto: number;

  @ApiProperty({ type: 'string', description: 'Nombre del archivo' })
  filename: string;

  @ApiProperty({ type: 'string', description: 'Ruta del archivo' })
  path: string;

  @ApiProperty({ type: 'string', description: 'Mime type' })
  mimetype: string;

  @ApiProperty({ type: 'boolean', description: 'Imagen principal' })
  is_main: boolean;

  @ApiProperty({ type: 'string', description: 'Descripción', required: false })
  descripcion?: string;

  @ApiProperty({ type: 'number', description: 'Usuario que crea' })
  created_by: number;

  @ApiProperty({ type: 'number', description: 'Estatus', default: 1 })
  estatus?: number;
}