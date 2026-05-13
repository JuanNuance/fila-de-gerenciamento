import { IsString, IsInt, Min, Max } from 'class-validator';

export class CreatePedidoDto {
  @IsInt()
  servicoId: number;

  @IsString()
  descricao: string;

  @IsInt()
  @Min(1)
  @Max(3)
  prioridade: number;
}
