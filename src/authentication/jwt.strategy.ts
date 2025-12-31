
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
//import { Request } from 'express';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import TokenPayload from './tokenPayload.interface';

 
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UsuariosService,
  ) {

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), 
      ignoreExpiration: false,
      secretOrKey: global.ENV.OTROS.JWT_SECRET
    });


    // super({
    //   jwtFromRequest: ExtractJwt.fromExtractors([(request: Request) => {
    //     return request?.cookies?.Authentication;
    //   }]),
    //   secretOrKey:  global.ENV.OTROS.JWT_SECRET //configService.get('JWT_SECRET')
    // });
  }
 
  async validate(payload: TokenPayload) {
    return this.userService.getById(payload.id_usuario);
  }
}