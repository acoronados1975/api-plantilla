import { ConfigModule } from "@nestjs/config";
import { TypeOrmModuleOptions} from "@nestjs/typeorm";
import { UsuariosSubscriber } from "src/usuarios/usuarios.subscriber";
import { AvalesSubscriber } from "src/avales/avales.subscriber";
import { CuentasSubscriber } from "src/cuentas/cuentas.subscriber";
import * as dotenv from 'dotenv';

dotenv.config();

//INICIAR HELPER DE AMBIENTE
import environment from "./../config/helpers/environment.helper";
const env = environment();
class ConfigService {
  constructor(private env: { [k: string]: string | undefined }) {}

  public getFactoryLoginModule() {
    return {
      useFactory: async () => {
        //AMBIENTE INICIAL - VARIABLE GLOBAL PARA TENER EL ARCHIVO DE CONFIGURACION CARGADO
        global.ENV = await env.getEnvironment();
        const ENV: any = global.ENV;

        return {
          secret: ENV.OTROS.JWT_SECRET,
          signOptions: { expiresIn: "1d" },
        };
      },
    };
  }

  public getFactoryDefaultEnvVars() {
    return {
      imports: [ConfigModule],
      useFactory: async () => {
        //AMBIENTE INICIAL - VARIABLE GLOBAL PARA TENER EL ARCHIVO DE CONFIGURACION CARGADO
        global.ENV = await env.getEnvironment();
        const ENV: any = global.ENV;

        console.log("ENV.POSTGRES.HOST", ENV.POSTGRES.HOST);
        console.log("ENV.POSTGRES.USER", ENV.POSTGRES.USER);

        return {
          type: "postgres",
          host: ENV.POSTGRES.HOST,
          port: parseInt(ENV.POSTGRES.PORT),
          username: ENV.POSTGRES.USER,
          password: ENV.POSTGRES.PASSWORD,
          database: ENV.POSTGRES.DB_NAME,
          entities: ["dist/**/*.entity.js"],
          synchronize: true,
          subscribers: [UsuariosSubscriber, CuentasSubscriber, AvalesSubscriber],
        } as TypeOrmModuleOptions;
      },
    };
  }
}

const configService = new ConfigService(process.env);
export { configService };
