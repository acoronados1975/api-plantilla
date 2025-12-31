import { EntitySubscriberInterface, EventSubscriber } from "typeorm";
import Aval from "./entities/avale.entity";

@EventSubscriber()
export class AvalesSubscriber implements EntitySubscriberInterface<Aval> {
  listenTo() {
    return Aval;
  }

  async afterLoad(aval: Aval): Promise<void> {

    const lastname=(aval?.segundo_apellido!=null)?aval?.segundo_apellido:'';

    aval.nombreCompleto = aval?.primer_apellido+ " " + lastname+ " " + aval?.nombre;
  }
}