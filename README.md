# 💊 db_farmacia

O db_farmacia é uma API RESTful desenvolvida com TypeScript e NestJS, com o objetivo de simular o gerenciamento de uma farmácia, permitindo o controle de produtos e categorias.

A aplicação segue boas práticas de desenvolvimento backend, com arquitetura em camadas e integração com banco de dados relacional.


## 🚀 Tecnologias Utilizadas

TypeScript | Node.js | NestJS | TypeORM | MySQL | Git e GitHub | Insomnia (testes de API)



## 🧠 Conceitos e Aprendizados Aplicados
Durante o desenvolvimento deste projeto, foram trabalhados:

>Protocolo HTTP (requisições e respostas), Banco de Dados relacional com MySQL, Modelagem de dados com DER (Diagrama Entidade Relacionamento),Integração com banco de dados utilizando TypeORM,Estruturação de APIs REST,Arquitetura em camadas (Controller, Service, Module, Entity),Relacionamento entre entidades (Produto ↔ Categoria) e Organização de projeto com NestJS.

## 📂 Estrutura do Projeto
src/
 ├── modules/
 │    ├── produto/
 │    └── categoria/
 ├── entities/
 ├── controllers/
 ├── services/
 └── config/

## ⚙️ Como Executar o Projeto
>🔽 Clone o repositório
git clone https://github.com/alicetolosa/projeto_final_bloco_02.git

>📁 Acesse a pasta do projeto: 
cd db_Farmacia

>📦 Instale as dependências:
npm install

>🛢️ Configure o banco de dados:
Crie um banco no MySQL
Atualize as credenciais no arquivo .env ou configuração do TypeORM

>▶️ Execute o projeto: 
npm run start:dev

## 🔗 Endpoints (Exemplo)
>📦 Produtos
- Método	Rota	Descrição
- GET	/produtos	Listar todos
- GET	/produtos/	Buscar por ID
- POST	/produtos	Cadastrar produto
- PUT	/produtos/	Atualizar produto
- DELETE	/produtos/	Deletar produto

>🗂️ Categorias
- Método	Rota	Descrição
- GET	/categorias	Listar todas
- GET	/categorias/	Buscar por ID
- POST	/categorias	Cadastrar categoria
- PUT	/categorias/	Atualizar categoria
- DELETE	/categorias/	Deletar categoria



## 🛠️ Ferramentas Utilizadas
- MySQL Workbench (modelagem e DER)
- VS Code (desenvolvimento)
- Insomnia (testes de API)

## 📖 Aprendizados

Este projeto foi essencial para consolidar conhecimentos em:

> Criação de APIs REST com NestJS, Integração com banco de dados relacional, Implementação de CRUD completo, Modelagem de dados e relacionamentos e Organização de código escalável.

## 🚀 Melhorias Futuras
- Implementar autenticação com JWT
- Adicionar validações com class-validator
- Documentação com Swagger
- Paginação e filtros nos endpoints
- Deploy da API

## 👩‍💻 Autora

Feito por Alice Tolosa 💙

🔗 GitHub: https://github.com/alicetolosa
🔗 LinkedIn: https://www.linkedin.com/in/alice-oliveira81/
