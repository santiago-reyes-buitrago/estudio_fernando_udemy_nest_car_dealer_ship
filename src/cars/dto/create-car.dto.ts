import { IsString } from "class-validator";

export class CreateCarDto {
    @IsString({message: "La marca debe ser cadena de texto"})
    readonly brand: string;
    @IsString()
    readonly model: string;
}