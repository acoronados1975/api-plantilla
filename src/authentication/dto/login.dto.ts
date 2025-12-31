import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class LoginDto{

    @ApiProperty({ example: 'Correo del empleado' })
    @IsNotEmpty()
    @IsString()
    email: string;

    @ApiProperty({ example: 'Contraseña del empleado' })
    @IsNotEmpty()
    @IsString()
    password: string;

}