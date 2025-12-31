import { Module } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { UsuariosModule } from 'src/usuarios/usuarios.module';
import { AuthenticationController } from './authenticationController';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
 
@Module({
    imports: [
        UsuariosModule,
      PassportModule,
      ConfigModule.forRoot(),
      JwtModule.registerAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: async (configService: ConfigService) => ({
          secret: configService.get('JWT_SECRET'),
          signOptions: {
            expiresIn: `${configService.get('JWT_EXPIRATION_TIME')}`,
          },
        }),
      }),
    ],
    providers: [AuthenticationService, LocalStrategy, JwtStrategy],
    controllers: [AuthenticationController]
  })
  export class AuthenticationModule {}