import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import LocalFile from 'src/usuarios/entities/localfile.entity';
import { existsSync, mkdirSync } from 'fs';

@Injectable()
class LocalFilesService {
  constructor(
    @InjectRepository(LocalFile)
    private localFilesRepository: Repository<LocalFile>,
  ) {}

  async saveLocalFileData(fileData: LocalFileDto){
    const directory = process.cwd();
    const newFile = await this.localFilesRepository.create(fileData);
    
    if(!existsSync(`${directory}/uploadedFiles/products`)){
      await mkdirSync(`${directory}/uploadedFiles/products`, {recursive: true})
    }

    await this.localFilesRepository.save(newFile);
    
    return newFile;
  }

  async getFileById(fileId: number) {
    const file = await this.localFilesRepository.findOneBy({ id: fileId });
    if (!file) {
      throw new NotFoundException();
    }
    return file;
  }
}

export default LocalFilesService;