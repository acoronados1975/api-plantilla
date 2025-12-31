import { NotFoundException } from '@nestjs/common';

class UsuarioNotFoundException extends NotFoundException {
  constructor(id_usuario: number) {
    super(`El usuario con el ID ${id_usuario} no fue encontrado`);
  }
}

export default UsuarioNotFoundException;
