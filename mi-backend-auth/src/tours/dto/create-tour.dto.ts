import { IsString, IsNotEmpty, IsNumber, IsDateString } from 'class-validator';

export class CreateTourDto {
	@IsString()
	@IsNotEmpty()
	nombre: string;

	@IsString()
	@IsNotEmpty()
	destino: string;

	@IsString()
	@IsNotEmpty()
	descripcion: string;

	@IsNumber()
	precio: number;

	@IsDateString()
	fecha_inicio: string;
}
