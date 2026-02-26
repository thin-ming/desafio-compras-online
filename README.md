# 🛒 Desafio Compras Online

[![NestJS](https://img.shields.io/badge/NestJS-EE2D2D?style=for-the-badge\&logo=nestjs\&logoColor=white)](https://nestjs.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)](https://reactjs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge\&logo=next.js\&logoColor=white)](https://nextjs.org/)
[![TypeORM](https://img.shields.io/badge/TypeORM-000000?style=for-the-badge)](https://typeorm.io/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge\&logo=tailwind-css\&logoColor=white)](https://tailwindcss.com/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge\&logo=mysql\&logoColor=white)](https://www.mysql.com/)

Sistema de compras online com backend em **NestJS** e frontend em **React/Next.js**, utilizando **Docker** para fácil execução e desenvolvimento.

---

## 🚀 Como Executar o Projeto

Certifique-se de ter o **Docker** instalado. Depois, execute:

```bash
docker-compose up
```

Isso iniciará todos os serviços necessários (frontend, backend e banco de dados).

---

## 🛠 Tecnologias Utilizadas

### Backend

* **[NestJS](https://nestjs.com/)** – Framework Node.js com modularização e injeção de dependência
* **[TypeORM](https://typeorm.io/)** – ORM para manipulação do banco de dados
* **[MySQL](https://www.mysql.com/)** – Banco relacional

### Frontend

* **[React](https://reactjs.org/)** – Biblioteca para interfaces
* **[Next.js](https://nextjs.org/)** – Framework React com Server/Client Components
* **[Tailwind CSS](https://tailwindcss.com/)** – Framework CSS responsivo e customizável
* **[Lucide React](https://lucide.dev/)** – Biblioteca de ícones
* **[Sonner](https://sonner.emilkowal.ski/)** – Alertas e notificações

---

## 🧩 Principais Decisões Técnicas

### Backend

* **Arquitetura**:

  * **Controller** – Recebe e valida dados, chama o Service
  * **Service** – Lógica de negócio, tratamento de erros e logs
  * **Repository (TypeORM)** – Abstração do banco e relacionamento entre `Order` e `OrderItem`

- Para a validação de dados foi utilizado o ValidationPipe do nestjs, class-validator e DTO CreateOrderDto garante tipos e items é validado individualmente, e caso de divergência é gerado erro com o motivo.

- No banco de dados foi utilizado MySql, migrations para criar e versionar as tabelas e seus relacionamentos.

- Para logs foi utilizado o Logger do nest.

### Frontend

- Next com React foi esolhido por já trazer opção de, server e client components, suporte a layouts aninhados e rota baseada em pastas.

- Tailwind como lib css que já traz um conjunto de classes responsivas e muitas opções de customizações.

- A lib Sonner para alertas de caso erro na criação de um pedido.

- Lucide react uma lib que tem uma grande lista de icones.

- Componentes isolados como Header, Footer e ProductCard para melhor organização e escalabilidade.

- Skeleton loading nos card dos produtos antes de ser carregados, para oferecer um feedback visual ao usuário

---

## ⚡ Melhorias Futuras

- Sistema de login com JWT, assim posibilitando a persistencia dos dados do carrinho, histório de compras e sistema de notificação por email.

- As configurações no prejeto foi focado somente em ambiente DEV, e com possibilidade e evoluir com configs para ambiente PROD

- Teste unitário

- O estoque é gerado um número randômico, dá pra evoluir com uma tabelas de estoque para controle.

- No front poderia ter uma página de detalhes, assim com opção de adicionar a quantidade desejado no carrinho.
