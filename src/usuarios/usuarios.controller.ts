// En src/usuarios/usuarios.controller.ts

import { Controller, Get, Post, Body, Patch, Param, UseGuards, Query, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto, UpdateUsuarioDto, SelectUsuariosDto, FiltroUsuarioDto, deleteUsuarioDto } from '../dtos';
import FindOneParams from 'src/utils/findOneParams';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { Express } from 'express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';

// Define las opciones de multer para ambos usos de archivo
const multerOptions = {
    storage: diskStorage({
        destination: './uploadedFiles/avatars',
        filename: (req, file, callback) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            const ext = extname(file.originalname);
            const filename = `${file.fieldname}-${uniqueSuffix}${ext}`;
            callback(null, filename);
        },
    }),
    fileFilter: (req, file, callback) => {
        if (!file.mimetype.includes('image')) {
            return callback(
                new BadRequestException('Provide a valid image file.'),
                false,
            );
        }
        callback(null, true);
    },
    limits: {
        fileSize: Math.pow(1024, 2), // 1MB
    },
};


@Controller('usuarios')
@UseGuards(AuthGuard('jwt')) // Aplica el guardia a todas las rutas por defecto
export class UsuariosController {
    constructor(private readonly usuariosService: UsuariosService) { }

    @Post()
    create(@Body() createUsuarioDto: CreateUsuarioDto) {
        return this.usuariosService.create(createUsuarioDto);
    }

    @Get('getall')
    findAll(@Query() filtro: FiltroUsuarioDto): Promise<SelectUsuariosDto[]> {
        return this.usuariosService.findAll(filtro);
    }

    @Get('getfilter')
    getAll(@Query() filtro: FiltroUsuarioDto) {
        return this.usuariosService.getAll(filtro);
    }

    @Get('getusersfilter')
    getUserFilters(@Query() filtro: FiltroUsuarioDto) {
        return this.usuariosService.getByRol(filtro);
    }

    @Get('id/:id_usuario')
    getUserId(@Param() { id_usuario }: FindOneParams, @Query() filtro: FiltroUsuarioDto) {
        return this.usuariosService.gerUserId(+id_usuario, filtro);
    }

    @Get('verificacorreo/:email/:id_usuario')
    findEmail(@Param('email') email: string, @Param('id_usuario') id_usuario: number) {
        return this.usuariosService.findEmail(email, +id_usuario);
    }

    @Get('verificarfc/:rfc/:id_usuario')
    findRFC(@Param('rfc') rfc: string, @Param('id_usuario') id_usuario: number) {
        return this.usuariosService.findRFC(rfc, +id_usuario);
    }

    @Get('verificacurp/:curp/:id_usuario')
    findCurp(@Param('curp') curp: string, @Param('id_usuario') id_usuario: number) {
        return this.usuariosService.findCURP(curp, +id_usuario);
    }

    @Patch('profile/:id_usuario')
    @UseInterceptors(FileInterceptor('avatar', multerOptions))
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        description: 'Actualización del perfil con datos y archivo opcional.',
        type: UpdateUsuarioDto, // Reemplaza esto con un DTO que incluya el archivo si usas Swagger
    })
    updateProfile(
        @Param('id_usuario') id_usuario: number,
        @Body() updateUsuarioDto: UpdateUsuarioDto,
        @UploadedFile() avatarFile?: Express.Multer.File,
    ) {
        return this.usuariosService.updateProfile(+id_usuario, updateUsuarioDto, avatarFile);
    }

    @Patch('delete/:id_usuario')
    delete(@Param('id_usuario') id_usuario: number, @Body() delUsuarioDto: deleteUsuarioDto) {
        return this.usuariosService.deleteUsuario(+id_usuario, delUsuarioDto);
    }

    @Patch('update/:id_usuario')
    updateUser(@Param('id_usuario') id_usuario: number, @Body() updateUsuarioDto: UpdateUsuarioDto) {
        return this.usuariosService.update(+id_usuario, updateUsuarioDto);
    }


    @Patch('updateoperativo/:id_usuario')
    updateUserOperativo(@Param('id_usuario') id_usuario: number, @Body() updateUsuarioDto: UpdateUsuarioDto) {
        return this.usuariosService.updateOperativo(+id_usuario, updateUsuarioDto);
    }


}