import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, BadRequestException, UseInterceptors, UploadedFiles, NotFoundException, ParseIntPipe, Res, StreamableFile } from '@nestjs/common';
import { ProductImagesService } from './product_images.service';
import { UpdateProductImageDto, FiltroImagesDto, deleteImageDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { createReadStream } from 'fs';

const multerOptionsProductos = {
  storage: diskStorage({
    destination: './uploadedFiles/products',
    filename: (req, file, callback) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = extname(file.originalname);
      const filename = `product-${uniqueSuffix}${ext}`;
      callback(null, filename);
    },
  }),
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.includes('image')) {
      return callback(
        new BadRequestException('Sólo se permiten archivos de imagen.'),
        false,
      );
    }
    callback(null, true);
  },
  limits: {
    fileSize: Math.pow(1024, 2) * 5, // 5MB
  },
};


@Controller('product-images')
export class ProductImagesController {
  constructor(private readonly productImagesService: ProductImagesService) { }

  @Post('create')
  @UseInterceptors(FilesInterceptor('files', 10, multerOptionsProductos))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Crear imágenes para un producto',
    schema: {
      type: 'object',
      properties: {
        id_producto: { type: 'number' },
        created_by: { type: 'number' },
        'imagenes[0][descripcion]': { type: 'string' },
        'imagenes[0][is_main]': { type: 'boolean' },
        'imagenes[0][estatus]': { type: 'number' },
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  async createProductImages(
    @Body() body: any,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.productImagesService.createProductImages(body, files);
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('getall/:id_producto')
  findAll(@Param('id_producto') id_producto: number, @Query() filtro: FiltroImagesDto) {
    return this.productImagesService.findAll(+id_producto, filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getid/:id')
  findOne(@Param('id') id: string) {
    return this.productImagesService.findOne(+id);
  }

  @Get(':id')
  async getProductImageById(
    @Param('id', ParseIntPipe) id: number,
    @Res({ passthrough: true }) response: Response,
  ) {
    const img = await this.productImagesService.findOne(id);

    if (!img) {
      throw new NotFoundException('Imagen no encontrada');
    }

    const stream = createReadStream(join(process.cwd(), img.url)); 
    response.set({
      'Content-Disposition': `inline; filename="${img.url.split('\\').pop()}"`,
      'Content-Type': 'image/jpeg', 
    });

    return new StreamableFile(stream);
  }


  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductImageDto: UpdateProductImageDto) {
    return this.productImagesService.update(+id, updateProductImageDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productImagesService.remove(+id);
  }

  @UseGuards(AuthGuard('jwt'))
    @Patch('delete/:id_image')
    delete(@Param('id_image') id_image: number, @Body() deleteImageDto: deleteImageDto) {
      return this.productImagesService.deleteImage(+id_image, deleteImageDto);
    }
  


}
