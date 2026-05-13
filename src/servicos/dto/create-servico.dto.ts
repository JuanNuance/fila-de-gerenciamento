import { IsString, IsInt, Min } from 'class-validator';

export class CreateServicoDto {
  @IsString()
  nome: string;

  @IsInt()
  @Min(0)
  duracao: number;
}
