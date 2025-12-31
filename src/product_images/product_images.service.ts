import { BadRequestException, HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import ProductImage from './entities/product_image.entity';
import { CreateProductImageDto, UpdateProductImageDto, FiltroImagesDto, deleteImageDto } from '../dtos';
import { existsSync, unlinkSync } from 'fs';
import { join } from 'path';

@Injectable()
export class ProductImagesService {

  constructor(
    @InjectRepository(ProductImage) private imagesRepository: Repository<ProductImage>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createProductImageDto: CreateProductImageDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    console.log(createProductImageDto);

    try {

      const newUser = await this.imagesRepository.create(createProductImageDto);
      await queryRunner.manager.save(newUser);

      await queryRunner.commitTransaction();
    } catch (error) {

      await queryRunner.rollbackTransaction();
      return error;
    }
    finally {
      await queryRunner.release();
    }

    return 'Registro agregado correctamente';
  }


  async createProductImages(body: any, files: Express.Multer.File[]) {


    try {

      const { id_producto, created_by } = body;

      if (!files || files.length === 0) {
        throw new BadRequestException('Debes subir al menos una imagen.');
      }

      const savedImages = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        const metadata = body.imagenes?.[i] || {}; // cada imagen[i] con descripcion, estatus, etc.

        const newImage = this.imagesRepository.create({
          id_producto: Number(id_producto),
          created_by: Number(created_by),
          url: file.path, // ruta física en el servidor
          descripcion: metadata.descripcion || '',
          is_main: metadata.is_main === 'true' || metadata.is_main === true,
          estatus: Number(metadata.estatus) ?? 1,
        });

        const saved = await this.imagesRepository.save(newImage);
        savedImages.push(saved);
      }

      return savedImages;

    } catch (error) {

      return error;

    }


  }


  async findAll(id_producto: number, filtro: FiltroImagesDto) {
    const estatus = filtro.estatus ?? [1];

    try {
      return await this.imagesRepository.find({
        where: {
          id_producto: id_producto,
          estatus: In(estatus)
        },
        order: {
          id_pimage: "ASC"
        },
      });
    } catch (error) {
      return error;
    }
  }

  async findOne(id_pimage: number) {
    try {
      const post = await this.imagesRepository.findOne({ where: { id_pimage } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_pimage);

    } catch (error) {
      if (error?.code === 400) {
        throw new HttpException(
          'User with that email already exists',
          HttpStatus.BAD_REQUEST,
        );
      }
      throw new HttpException(
        'Ocurrio un error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id_pimage: number, updateProductImageDto: UpdateProductImageDto) {
    try {
      await this.imagesRepository.update(id_pimage, updateProductImageDto);
      const updateUser = await this.imagesRepository.findOneBy({ id_pimage });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_pimage: number) {
    try {
      const deleteResponse = await this.imagesRepository.delete(id_pimage);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }



  async deleteImage(id_pimage: number, deleteImageDto: deleteImageDto) {
    try {
      const image = await this.imagesRepository.findOneBy({ id_pimage });
      deleteImageDto.deleteAt = new Date().toISOString().split('T')[0];

      if (!image) throw new NotFoundException('Imagen no encontrada');

      const filePath = join(process.cwd(), image.url.replace(/\\/g, '/'));

      if (existsSync(filePath)) {
        try {
          unlinkSync(filePath);
        } catch (err) {
          console.error('Error al eliminar el archivo:', err);
        }
      }


      await this.imagesRepository.update(id_pimage, deleteImageDto);
      const deleteImage = await this.imagesRepository.findOneBy({ id_pimage });
      if (deleteImage) return deleteImage;

    } catch (error) {
      console.log(error);
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }



}
