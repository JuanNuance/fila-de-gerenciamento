import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';
import { Pedido, PedidoStatus } from './entities/pedido.entity';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class PedidosService {
  private pedidos: Pedido[] = [];
  private idCounter = 1;

  constructor(@InjectQueue('order-queue') private orderQueue: Queue) {}

  async create(createPedidoDto: CreatePedidoDto) {
    const novoPedido: Pedido = {
      id: this.idCounter++,
      servicoId: createPedidoDto.servicoId,
      descricao: createPedidoDto.descricao,
      prioridade: createPedidoDto.prioridade,
      status: PedidoStatus.PENDENTE,
      criadoEm: new Date(),
    };

    this.pedidos.push(novoPedido);

    // Adiciona na fila com prioridade (BullMQ: menor número = maior prioridade)
    await this.orderQueue.add('process-order', {
      pedidoId: novoPedido.id,
    }, {
      priority: novoPedido.prioridade,
    });

    return novoPedido;
  }

  findAll() {
    return this.pedidos;
  }

  findOne(id: number) {
    const pedido = this.pedidos.find((p) => p.id === id);
    if (!pedido) {
      throw new NotFoundException(`Pedido #${id} não encontrado`);
    }
    return pedido;
  }

  update(id: number, updatePedidoDto: UpdatePedidoDto) {
    const index = this.pedidos.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Pedido #${id} não encontrado`);
    }

    this.pedidos[index] = {
      ...this.pedidos[index],
      ...updatePedidoDto,
    };

    return this.pedidos[index];
  }

  remove(id: number) {
    const index = this.pedidos.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Pedido #${id} não encontrado`);
    }

    const removido = this.pedidos[index];
    this.pedidos.splice(index, 1);
    return removido;
  }
}
