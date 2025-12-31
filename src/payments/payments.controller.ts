import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto, UpdatePaymentDto, deletePaymentDto, cancelPaymentDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentsService.create(createPaymentDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  async findAll() {

    return await this.paymentsService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('delete/:id_pay')
  delete(@Param('id_pay') id_pay: number, @Body() delPaymentDto: deletePaymentDto) {
    return this.paymentsService.deletePayment(+id_pay, delPaymentDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('pagos/:id_venta')
  getPagosDiferidos(@Param('id_venta') id_venta: string) {
    return this.paymentsService.getPagosVenta(+id_venta);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePaymentDto: UpdatePaymentDto) {
    return this.paymentsService.update(+id, updatePaymentDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('cancel/:id_pay')
  cancelPayment(@Param('id_pay') id_pay: string, @Body() canPaymentDto: cancelPaymentDto) {
    return this.paymentsService.cancelPayment(+id_pay, canPaymentDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.paymentsService.remove(+id);
  }
}
