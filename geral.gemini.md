# 🚀 Projeto NestJS + BullMQ: Sistema de Fila de Prioridade

## 📝 Visão Geral do Projeto
Este projeto é um sistema de processamento assíncrono desenvolvido com **NestJS**, utilizando **BullMQ** para gestão de filas e **Redis** como backend de mensagens. O objetivo principal é gerenciar o fluxo de "Pedidos" e "Serviços" de forma escalável, garantindo que tarefas críticas sejam processadas antes das tarefas comuns através de uma **fila de prioridade**.

## 🏗️ Arquitetura de Dados
Para fins de simplicidade e persistência volátil neste protótipo, o sistema utiliza **Arrays na Memória** (Singleton Services) em vez de um banco de dados relacional clássico.
- **Entidades:** Pedidos e Serviços.
- **Armazenamento:** Estruturas de Array `[]` injetadas via providers do NestJS.

## 🛠️ Tecnologias Utilizadas
- **Framework:** NestJS (Node.js)
- **Engine de Fila:** BullMQ
- **Broker:** Redis
- **Linguagem:** TypeScript

## 📂 Estrutura de Pastas e Responsabilidades

### 📦 `src/pedidos` (O Produtor / Producer)
Responsável pela interface de entrada e criação de tarefas.
- **Fluxo:** Recebe uma requisição HTTP -> Salva no Array de Pedidos -> Adiciona o trabalho na fila do BullMQ.
- **Regra de Prioridade:** O sistema atribui um valor numérico à prioridade (1 = Alta, 2 = Média, 3 = Baixa). O BullMQ processará sempre os números menores primeiro.

### 📦 `src/servicos` (O Consumidor / Consumer)
Responsável pelo processamento pesado e execução das tarefas.
- **Fluxo:** Escuta a fila `order-queue` -> Retira o próximo item disponível (respeitando a prioridade) -> Processa a lógica -> Atualiza o status do pedido no Array original.
- **Worker:** Implementa o `@Processor` para lidar com os Jobs de forma isolada.

## ⚙️ Fluxo de Trabalho (Workflow)
1. O usuário envia um POST para `/pedidos` com os dados do item e nível de urgência.
2. O `PedidosService` persiste o dado no array e despacha para o Redis via BullMQ.
3. O `ServicosConsumer` detecta o novo Job no Redis.
4. O processamento é executado (simulando delay).
5. O status do pedido é alterado para 'Concluído' no array global.

---
*Este documento serve como guia mestre para qualquer desenvolvedor ou IA que precise entender o contexto e a lógica de negócio deste sistema.*