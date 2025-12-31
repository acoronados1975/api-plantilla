
import { Request } from 'express';
import Usuarios from 'src/usuarios/entities/usuario.entity';
 
interface RequestWithUser extends Request {
  user: Usuarios;
}
 
export default RequestWithUser;