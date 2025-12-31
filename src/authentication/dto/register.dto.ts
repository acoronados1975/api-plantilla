
  import { IsEmail, IsString, IsNotEmpty, MinLength, Matches, IsOptional } from "@nestjs/class-validator";
  import { ApiProperty } from '@nestjs/swagger';
  
  export class RegisterDto {
    @IsEmail()
    email: string;
  
    @IsString()
    @IsNotEmpty()
    nombre: string;
  
    @ApiProperty({deprecated: true,description: 'Use the name property instead', })
    primer_apellido: string;
  
    @IsString()
    @IsNotEmpty()
    @MinLength(7)
    password: string;
  
    @ApiProperty({description: 'Has to match a regular expression: /^\\+[1-9]\\d{1,14}$/', example: '+123123123123', })
    @IsString()
    @IsNotEmpty()
    @Matches(/^\+[1-9]\d{1,14}$/)
    phoneNumber: string;

    @ApiProperty({ example: 'ID del usuario que agrega el registro.' })
        @IsOptional()
        readonly created_by: number;


  }
  
  export default RegisterDto;
  