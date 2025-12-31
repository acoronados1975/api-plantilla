import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { TipoPago } from '../entities/payment.entity';

export class CreatePaymentDto {
  @IsNumber()
  id_usuario: number;

  @IsNumber()
  id_cliente: number;

  @IsNumber()
  amount: number;

  @ApiProperty({
    example: 'pago_inicial',
    enum: TipoPago,
    description: 'Define si es pago inicial o pago recurrente',
  })
  @IsEnum(TipoPago, { message: 'tipo_pago debe ser pago_inicial o pago_recurrente' })
  tipo_pago: TipoPago;

  @IsString()
  payment_date: string;

  @IsNumber()
  estatus: number;

  @IsNumber()
  created_by: number;

  @IsNumber()
  id_paymethod: number;

  @IsNumber()
  id_venta: number;

  @IsString()
  fecha: string;

  @IsOptional()
  @IsNumber()
  id_pago: number;

  @IsString()
  @IsOptional()
  motivo: string;
}
