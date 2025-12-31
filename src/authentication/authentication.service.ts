import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from '../dtos'
import PostgresErrorCode from 'src/database/postgresErrorCode.enum';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import TokenPayload from './tokenPayload.interface';

@Injectable()
export class AuthenticationService {

  constructor(
    private readonly usersService: UsuariosService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) { }

  public async register(registrationData: RegisterDto) {

    const hashedPassword = await bcrypt.hash(registrationData.password, 10);

    try {
      const createdUser = await this.usersService.create({
        ...registrationData,
        password: hashedPassword
      });

      return createdUser;
    } catch (error) {
      if (error?.code === PostgresErrorCode.UniqueViolation) {
        throw new HttpException('El usuario con el correo electrónico ya existe', HttpStatus.BAD_REQUEST);
      }
      throw new HttpException('Error: ', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

// In AuthenticationService
public async getAuthenticatedUser(email: string, plainTextPassword: string) {
    try {
        // The getByEmail function returns a single user, not an array.
        const user = await this.usersService.getByEmail(email);

        // If the user object is null or undefined (not found),
        // throw an error.
        if (!user) {
            throw new HttpException('Wrong credentials provided', HttpStatus.BAD_REQUEST);
        }

        // The user object is now directly available, so you can
        // access its properties.
        await this.verifyPassword(plainTextPassword, user.password);
        
        // Return the single user object.
        return user;
    } catch (error) {
        // Re-throw the HttpException if it was already thrown,
        // or throw a new one for other errors.
        if (error instanceof HttpException) {
            throw error;
        }

        console.error("Error in getAuthenticatedUser:", error);
        throw new HttpException(
            'Wrong credentials provided',
            HttpStatus.BAD_REQUEST,
        );
    }
}

  private async verifyPassword(
    plainTextPassword: string,
    hashedPassword: string,
  ) {
    const isPasswordMatching = await bcrypt.compare(plainTextPassword, hashedPassword,);

    if (!isPasswordMatching) {
      throw new HttpException(
        'Wrong credentials provided',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  public getCookieWithJwtToken(id_usuario: number) {
    const payload: TokenPayload = { id_usuario };
    const token = this.jwtService.sign(payload);
    const cookie = `Authentication=${token}; HttpOnly; Path=/; Max-Age=${this.configService.get('JWT_EXPIRATION_TIME')}`;

    return {cookie, token}
  }

  public getCookieForLogOut() {
    return `Authentication=; HttpOnly; Path=/; Max-Age=0`;
  }


}
