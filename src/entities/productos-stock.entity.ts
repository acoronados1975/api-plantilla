import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    SELECT
      p.id_producto,
      p.nombre_producto,
      p.descripcion_producto,
      p.cantidad_por_unidad,
      p.precio_unitario,
      p.stock,
      p.unidades_orden,
      p.stock_minimo,
      p.estatus,
      p.id_brand,
      b.nombre AS brand_nombre,
      CASE
        WHEN p.stock <= p.stock_minimo THEN p.unidades_orden
        ELSE 0
      END AS cantidad_a_ordenar
    FROM productos p
    INNER JOIN brand b ON p.id_brand = b.id_brand
    WHERE p.estatus = 1
      AND p.stock <= p.stock_minimo
  `,
})
export class ProductosPorAgotarse {
  @ViewColumn({ name: 'id_producto' })
  id_producto: number;

  @ViewColumn({ name: 'nombre_producto' })
  nombre_producto: string;

  @ViewColumn({ name: 'descripcion_producto' })
  descripcion_producto: string;

  @ViewColumn({ name: 'cantidad_por_unidad' })
  cantidad_por_unidad: string;

  @ViewColumn({ name: 'precio_unitario' })
  precio_unitario: number;

  @ViewColumn({ name: 'stock' })
  stock: number;

  @ViewColumn({ name: 'unidades_orden' })
  unidades_orden: number;

  @ViewColumn({ name: 'stock_minimo' })
  stock_minimo: number;

  @ViewColumn({ name: 'estatus' })
  estatus: number;

  @ViewColumn({ name: 'id_brand' })
  id_brand: number;

  @ViewColumn({ name: 'brand_nombre' })
  brand_nombre: string;

  @ViewColumn({ name: 'cantidad_a_ordenar' })
  cantidad_a_ordenar: number;
}
