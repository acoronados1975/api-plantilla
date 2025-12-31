import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import Usuarios from './entities/usuario.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import LocalFile from './entities/localfile.entity';
import { LocalFilesModule } from 'src/local-files/local-files.module';

@Module({
  imports:[TypeOrmModule.forFeature([Usuarios, LocalFile]), LocalFilesModule],
  controllers: [UsuariosController],
  providers: [UsuariosService],
  exports: [UsuariosService]
})
export class UsuariosModule {}
