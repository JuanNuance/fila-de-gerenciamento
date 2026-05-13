# Implementação: Módulo de Pedidos (Producer)

Este módulo é responsável por gerenciar o ciclo de vida dos pedidos e despachar tarefas para a fila de processamento.

### 1. Data Access (Array Store)
- Criar um array global ou um Singleton Service que armazene os objetos de pedido.
- Estrutura sugerida: `{ id: number, item: string, status: string, prioridade: number }`.

### 2. Pedidos Service
- **Método Create:** 
    - Adicionar o pedido ao array.
    - Chamar o `AudioQueue` (ou `OrderQueue`) injetado do BullMQ.
    - **Fila de Prioridade:** Ao usar o método `add()`, utilize o objeto de opções para definir o peso:
      ```typescript
      await this.orderQueue.add('processar-pedido', pedido, { priority: pedido.prioridade });