import { DataSource } from 'typeorm';
import { CoordenadaCampo } from 'src/tarjetaxy/entities/tarjetaxy.entity';

export class CoordenadasSeeder {
  public static async run(dataSource: DataSource): Promise<void> {
    const repo = dataSource.getRepository(CoordenadaCampo);

    const campos = [
      'direccion',
      'cuenta',
      'folio',
      'vendedor',
      'pago',
      'abono',
      'dia_de_cobro',
      'inicia_a_pagar',
      'nombre',
      'colonia',
      'ciudad',
      'telefono',
      'productos',
    ];

    for (const campo of campos) {
      const existe = await repo.findOne({ where: { campo } });

      if (!existe) {
        const nuevo = repo.create({
          campo,
          x: 10, // coordenadas iniciales
          y: 10,
          formato: 'default',
          activo: true,
        });
        await repo.save(nuevo);
      }
    }

    console.log('✅ Coordenadas iniciales insertadas');
  }
}
