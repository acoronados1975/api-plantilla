import { Body, Req, Controller, HttpCode, Post, Res, Get, UnauthorizedException } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import RegisterDto from './dto/register.dto';
import RequestWithUser from './requestWithUser.interface';
import { LoginDto } from './dto/login.dto';
//import JwtAuthenticationGuard from './jwt-authentication.guard';
import { Response } from 'express'
//import { LocalAuthenticationGuard } from './localAuthentication.guard';

@Controller('authentication')
export class AuthenticationController {
    constructor(
        private readonly authenticationService: AuthenticationService
    ) { }

    @Post('register')
    async register(@Body() registrationData: RegisterDto) {
        return this.authenticationService.register(registrationData);
    }

    @HttpCode(200)
    @Post('log-in')
    async logIn(@Body() login: LoginDto, @Res({ passthrough: true }) response: Response) {
        // Authenticate the user
        // Assuming getAuthenticatedUser returns a single user object directly
        const authenticatedUser = await this.authenticationService.getAuthenticatedUser(login.email, login.password);
        if (!authenticatedUser) {
            throw new UnauthorizedException('Invalid credentials'); // Handle failed authentication
        }

        // Get JWT token and cookie
        const {
            cookie, token
        } = this.authenticationService.getCookieWithJwtToken(authenticatedUser.id_usuario);

     
        const userResponse = {
            id_usuario: authenticatedUser.id_usuario,
            nombre: authenticatedUser.nombre + ' ' + (authenticatedUser?.primer_apellido || ''),
            email: authenticatedUser.email,
            phoneNumber: authenticatedUser.phoneNumber,
            avatar: authenticatedUser.avatarId,
            token: token,
            roles: {
                id_rol: authenticatedUser.roles.id_rol,
                nombre_rol: authenticatedUser.roles.nombre_rol,
                permisos: authenticatedUser.roles.rel_rol_permiso.map(
                    (rel) => rel.permisos
                ),
            },
        };

     
        // Set the JWT cookie (optional, depending on your strategy)
        response.setHeader('Set-Cookie', cookie);

        // Clear password for security before returning (though not strictly necessary as it's not in userResponse)
        login.password = undefined;

        // Return the single user object (NOT an array)
        return userResponse;
    }

    //@UseGuards(JwtAuthenticationGuard)
    @Post('log-out')
    async logOut(@Req() request: RequestWithUser, @Res() response: Response) {

        response.setHeader('Set-Cookie', this.authenticationService.getCookieForLogOut());


        return response.status;
    }


    //@UseGuards(JwtAuthenticationGuard)
    @Get()
    authenticate(@Req() request: RequestWithUser) {
        const user = request.user;
        user.password = undefined;
        return user;
    }


}