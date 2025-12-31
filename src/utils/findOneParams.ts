import { IsNumberString } from 'class-validator';

class FindOneParams {
  @IsNumberString()
  id_usuario: string;
}

export default FindOneParams;