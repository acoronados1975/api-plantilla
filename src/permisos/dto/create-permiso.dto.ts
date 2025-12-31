export class CreatePermisoDto {
  nombre_permiso: string;
  clave: string;
  id_padre: number;
  tipo: string;
  estatus?: number;
  created_by?: number;
  roles?: number[]; // <-- ids de roles a relacionar
}

