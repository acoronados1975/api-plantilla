import { EntitySubscriberInterface, EventSubscriber } from "typeorm";
import Usuarios from "./entities/usuario.entity";

@EventSubscriber()
export class UsuariosSubscriber implements EntitySubscriberInterface<Usuarios> {
  listenTo() {
    return Usuarios;
  }

  async afterLoad(usuarios: Usuarios): Promise<void> {
    const lastname=(usuarios?.segundo_apellido!=null)?usuarios?.segundo_apellido:'';

    usuarios.fullName = usuarios?.primer_apellido+ " " + lastname + " " + usuarios?.nombre;
  }
}