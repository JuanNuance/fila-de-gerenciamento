export enum PedidoStatus {
  PENDENTE = 'pendente',
  PROCESSANDO = 'processando',
  CONCLUIDO = 'concluido',
}

export class Pedido {
  id: number;
  servicoId: number;
  descricao: string;
  prioridade: number; // 1 = Alta, 2 = Média, 3 = Baixa
  status: PedidoStatus;
  criadoEm: Date;
}
