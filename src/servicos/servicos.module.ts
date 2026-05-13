import { Module } from '@nestjs/common';
import { ServicosService } from './servicos.service';
import { ServicosController } from './servicos.controller';
import { ServicosConsumer } from './servicos.consumer';
import { PedidosModule } from '../pedidos/pedidos.module';

@Module({
  imports: [PedidosModule],
  controllers: [ServicosController],
  providers: [ServicosService, ServicosConsumer],
})
export class ServicosModule {}
