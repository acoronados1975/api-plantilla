import { EntitySubscriberInterface, EventSubscriber } from "typeorm";
import { CuentaCliente } from "./entities/cuenta_clientes.entity";

@EventSubscriber()
export class CuentasSubscriber implements EntitySubscriberInterface<CuentaCliente> {
  listenTo() {
    return CuentaCliente;
  }

  async afterLoad(cuenta: CuentaCliente): Promise<void> {
    const fulldate= 'Folio: ' + cuenta?.folio + ' No. cuenta: ' + cuenta?.numero_cuenta;

    cuenta.cuenta_folio = fulldate;
  }
}