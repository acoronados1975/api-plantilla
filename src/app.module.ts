import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { configService } from './config/config.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthenticationModule } from './authentication/authentication.module';
import { ConfigModule } from '@nestjs/config';
import { ProductosModule } from './productos/productos.module';
import { VentasModule } from './ventas/ventas.module';
import { CmunicipiosModule } from './catalogos/cmunicipios/cmunicipios.module';
import { CestadosrepublicaModule } from './catalogos/cestadosrepublica/cestadosrepublica.module';
import { CcoloniasModule } from './catalogos/ccolonias/ccolonias.module';
import { PagosDiferidosModule } from './pagos-diferidos/pagos-diferidos.module';
import { InteresesDescuentosModule } from './intereses-descuentos/intereses-descuentos.module';
import { ClocalidadesModule } from './catalogos/clocalidades/clocalidades.module';
import * as Joi from '@hapi/joi';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter } from './exception/http-exception.filter';
import { RolesModule } from './roles/roles.module';
import { PermisosModule } from './permisos/permisos.module';
import { BrandsModule } from './brands/brands.module';
import { ProductImagesModule } from './product_images/product_images.module';
import { ProductAttributesModule } from './product_attributes/product_attributes.module';
import { RoutesModule } from './routes/routes.module';
import { AgentRoutesModule } from './agent_routes/agent_routes.module';
import { PaymentsModule } from './payments/payments.module';
import { PaymentMethodsModule } from './payment_methods/payment_methods.module';
import { CategoriasModule } from './categorias/categorias.module';
import { AvalesModule } from './avales/avales.module';
import { CuentasModule } from './cuentas/cuentas.module';
import { ParametrosModule } from './parametros/parametros.module';
import { LocalFilesModule } from './local-files/local-files.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TarjetaxyModule } from './tarjetaxy/tarjetaxy.module';
import { PostgresListenerModule } from './postgres-listener/postgres-listener.module';

@Module({
  imports: [
     ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploadedFiles'),
      serveRoot: '/uploads',
    }),
    UsuariosModule,
   TypeOrmModule.forRootAsync(configService.getFactoryDefaultEnvVars()), AuthenticationModule,
   ConfigModule.forRoot({
    validationSchema: Joi.object({
      //...
      JWT_SECRET: Joi.string().required(),
      JWT_EXPIRATION_TIME: Joi.string().required(),
    })
  }),
   ProductosModule,
   VentasModule,
   CmunicipiosModule,
   CestadosrepublicaModule,
   CcoloniasModule,
   PagosDiferidosModule,
   InteresesDescuentosModule,
   ClocalidadesModule,
   RolesModule,
   PermisosModule,
   BrandsModule,
   ProductImagesModule,
   ProductAttributesModule,
   RoutesModule,
   AgentRoutesModule,
   PaymentsModule,
   PaymentMethodsModule,
   CategoriasModule,
   AvalesModule,
   CuentasModule,
   ParametrosModule,
   LocalFilesModule,
   TarjetaxyModule,
   PostgresListenerModule
  ],
  controllers: [AppController],
  providers: [AppService, {
    provide: APP_FILTER,
    useClass: AllExceptionsFilter,
  }],
})
export class AppModule {}
