import { IsBoolean, IsDate, IsNumber, IsString } from 'class-validator';

export class UpdateVueloDto {
    @IsString()
    origen: string;

    @IsString()
    destino: string;

    @IsDate()
    fecha: Date;

    @IsNumber()
    precio: Number;

    @IsNumber()
    asientosDisponibles: Number;

    @IsBoolean()
    estado: Boolean;
}
