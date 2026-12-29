
# 🚗 Catálogo de Veículos

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 📋 Sobre o projeto

Sistema de gerenciamento e geração de catálogo de veículos, desenvolvido como projeto acadêmico do curso de Análise e Desenvolvimento de Sistemas no Senac RS.

A aplicação permite gerenciar veículos por meio de uma interface de linha de comando (CLI), armazenar informações em arquivos locais e gerar automaticamente um catálogo em HTML para visualização no navegador.

## 🌐 Demonstração online

[![Acessar catálogo](https://img.shields.io/badge/Acessar-Catálogo_Online-0078D4?style=for-the-badge&logo=github)](https://luanhernandez.github.io/catalogo-veiculos/veiculos.html)

A demonstração permite visualizar o catálogo de veículos diretamente pelo navegador, sem necessidade de instalação.

O gerenciamento dos veículos é realizado localmente através da interface de linha de comando (CLI) com Node.js.

---

## ⚙️ Funcionalidades

- Cadastro de veículos;
- Listagem de veículos cadastrados;
- Pesquisa por marca ou modelo;
- Alteração de registros;
- Exclusão de veículos;
- Geração automática de catálogo HTML;
- Armazenamento persistente em arquivo TXT;
- Relatório com quantidade de veículos;
- Cálculo do valor total e preço médio;
- Identificação do veículo mais caro e mais barato;
- Formatação monetária no padrão brasileiro.

## 🛠️ Tecnologias utilizadas

- JavaScript
- Node.js
- HTML5
- CSS3
- NPM
- Prompt-sync
- File System (fs)
- Path
- Git e GitHub
- Visual Studio Code

## 📚 Conhecimentos aplicados

- Lógica de programação;
- Operações CRUD;
- Programação estruturada;
- Arrays e objetos;
- Funções e estruturas de repetição;
- Estruturas condicionais;
- Manipulação de arquivos;
- Persistência de dados;
- Geração dinâmica de HTML;
- Gerenciamento de dependências;
- Versionamento de código.

## 📂 Estrutura do projeto

    catalogo-veiculos/
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── README.md
    ├── veiculos.js
    ├── veiculos.txt
    └── veiculos.html

---

## 📸 Demonstração do sistema

### Interface de linha de comando (CLI)

Menu interativo para gerenciamento de veículos.

![Menu do sistema](screenshots/menu-terminal.png)

### Catálogo Web

Página HTML gerada automaticamente a partir dos veículos cadastrados no sistema.

![Catálogo de veículos](screenshots/catalogo-web.png)

---

## 🚀 Como executar

### Pré-requisitos

- Node.js
- NPM
- Git

### Instalação

Clone o repositório:

```bash
git clone https://github.com/LuanHernandez/catalogo-veiculos.git
```

Acesse a pasta do projeto:

```bash
cd catalogo-veiculos
```

Instale as dependências:

```bash
npm install
```

Execute o sistema:

```bash
npm start
```

No PowerShell, caso a execução de scripts esteja bloqueada, utilize npm.cmd no lugar de npm.

Para visualizar o catálogo, selecione a opção 4 no menu e abra o arquivo veiculos.html no navegador.

## 👨‍💻 Desenvolvedor

**Luan Hernandez**

Estudante de Análise e Desenvolvimento de Sistemas — Senac RS.

- [LinkedIn](https://www.linkedin.com/in/luan-hernandez-7b64a0421/)
- [GitHub](https://github.com/LuanHernandez)

---

Projeto desenvolvido para fins acadêmicos e evolução profissional em Tecnologia da Informação.
