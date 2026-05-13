import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateServicoDto } from './dto/create-servico.dto';
import { UpdateServicoDto } from './dto/update-servico.dto';
import { Servico } from './entities/servico.entity';

@Injectable()
export class ServicosService {
  private servicos: Servico[] = [];
  private idCounter = 1;

  create(createServicoDto: CreateServicoDto) {
    const novoServico: Servico = {
      id: this.idCounter++,
      nome: createServicoDto.nome,
      duracao: createServicoDto.duracao,
    };
    this.servicos.push(novoServico);
    return novoServico;
  }

  findAll() {
    return this.servicos;
  }

  findOne(id: number) {
    const servico = this.servicos.find((s) => s.id === id);
    if (!servico) {
      throw new NotFoundException(`Serviço #${id} não encontrado`);
    }
    return servico;
  }

  update(id: number, updateServicoDto: UpdateServicoDto) {
    const index = this.servicos.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Serviço #${id} não encontrado`);
    }

    this.servicos[index] = {
      ...this.servicos[index],
      ...updateServicoDto,
    };

    return this.servicos[index];
  }

  remove(id: number) {
    const index = this.servicos.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Serviço #${id} não encontrado`);
    }

    const removido = this.servicos[index];
    this.servicos.splice(index, 1);
    return removido;
  }
}
