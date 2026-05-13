## 📂 Pasta: `servicos` (Processamento/Serviços)

Este módulo atua como o "Consumidor" (Consumer/Worker). Ele "escuta" a fila e executa a lógica pesada ou demorada que não deve travar o banco de dados principal.

### `servicos.md`
```markdown
# Implementação: Módulo de Serviços (Consumer)

Este módulo contém a inteligência de processamento que retira os itens da fila e atualiza o estado da aplicação.

### 1. Processor (Worker)
- Criar uma classe decorada com `@Processor('order-queue')`.
- Implementar o método `@Process('processar-pedido')`.
- O método deve:
    1. Simular um processamento demorado (ex: `setTimeout` ou um loop pesado).
    2. Acessar o array de pedidos (através do serviço compartilhado).
    3. Atualizar o `status` do pedido de "Pendente" para "Concluído" no array.

### 2. Lógica de Negócio
- Implementar logs para visualizar a **Fila de Prioridade** em ação:
  - Printe no console o ID do pedido que está sendo processado.
  - Se você enviar 3 pedidos (Prioridade 3, 1 e 2) rapidamente, o Worker deve imprimir o de prioridade 1 primeiro, independente da ordem de chegada.

### 3. Error Handling
- Adicionar ouvintes para eventos de falha (`@OnQueueFailed`) para garantir que, se o processamento falhar, o status do pedido no array seja atualizado para "Erro".