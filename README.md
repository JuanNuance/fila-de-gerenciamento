# 🚀 Sistema de Fila de Prioridade (NestJS + BullMQ)

Este projeto é um sistema de processamento assíncrono desenvolvido com **NestJS**, utilizando **BullMQ** para a gestão de filas e **Redis** como broker de mensagens. O sistema demonstra como gerenciar tarefas com diferentes níveis de urgência, garantindo que pedidos críticos sejam processados antes dos comuns.

## 📝 O que o projeto faz?

O sistema permite o gerenciamento de **Pedidos** e **Serviços** através de uma API REST:

1.  **Gerenciamento de Serviços:** Define tipos de tarefas (ex: "Processamento de Vídeo", "Envio de E-mail") e sua duração simulada.
2.  **Criação de Pedidos:** Ao criar um pedido, o usuário associa um serviço e define uma prioridade (1 = Alta, 2 = Média, 3 = Baixa).
3.  **Processamento Assíncrono:** O pedido é imediatamente salvo em memória e enviado para uma fila no Redis.
4.  **Consumo Inteligente (Worker):** Um processador em background (Consumer) retira os itens da fila respeitando a prioridade do BullMQ. Ele simula o trabalho baseado na duração definida no serviço, atualizando o status do pedido de `PENDENTE` -> `PROCESSANDO` -> `CONCLUIDO`.

## 🛠️ Tecnologias Utilizadas

- **Framework:** [NestJS](https://nestjs.com/)
- **Gerenciamento de Filas:** [BullMQ](https://docs.bullmq.io/)
- **Broker de Mensagens:** [Redis](https://redis.io/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Validação:** [Class-validator](https://github.com/typestack/class-validator) & [Class-transformer](https://github.com/typestack/class-transformer)
- **Persistência:** Arrays em Memória (Singleton Services) para fins de prototipagem rápida.

## ⚙️ Como Executar

1.  **Pré-requisitos:** Ter o Node.js e um servidor Redis rodando (pode ser via Docker: `docker run -p 6379:6379 -d redis`).
2.  **Instalação:**
    ```bash
    npm install
    ```
3.  **Rodar a aplicação:**
    ```bash
    npm run start:dev
    ```

---
*Desenvolvido para demonstrar arquiteturas orientadas a eventos e processamento distribuído.*
(o projeto utiliza apenas arrays in-memory, pois é pra fins educativos)
