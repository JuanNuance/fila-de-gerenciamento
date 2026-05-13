import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { PedidosService } from '../pedidos/pedidos.service';
import { ServicosService } from './servicos.service';
import { PedidoStatus } from '../pedidos/entities/pedido.entity';

@Processor('order-queue')
export class ServicosConsumer extends WorkerHost {
  private readonly logger = new Logger(ServicosConsumer.name);

  constructor(
    private readonly pedidosService: PedidosService,
    private readonly servicosService: ServicosService,
  ) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    const { pedidoId } = job.data;
    this.logger.log(`Processando pedido #${pedidoId}...`);

    try {
      const pedido = this.pedidosService.findOne(pedidoId);
      const servico = this.servicosService.findOne(pedido.servicoId);

      // Atualiza status para Processando
      this.pedidosService.update(pedidoId, { status: PedidoStatus.PROCESSANDO } as any);

      // Simula um processamento baseado na duração do serviço
      this.logger.log(`Serviço "${servico.nome}" vai levar ${servico.duracao}ms`);
      await new Promise((resolve) => setTimeout(resolve, servico.duracao));

      // Atualiza status para Concluido
      this.pedidosService.update(pedidoId, { status: PedidoStatus.CONCLUIDO } as any);

      this.logger.log(`Pedido #${pedidoId} concluído com sucesso!`);
    } catch (error) {
      this.logger.error(`Erro ao processar pedido #${pedidoId}: ${error.message}`);
    }
  }
}
