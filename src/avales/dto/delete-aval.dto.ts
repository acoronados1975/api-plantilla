import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class DeleteAvaleDto {
  @ApiProperty({ example: 177, description: 'ID del usuario que elimina el aval' })
  @IsInt({ message: 'delete_by debe ser un número entero' })
  @IsNotEmpty({ message: 'delete_by es requerido' })
  delete_by: number;
}
