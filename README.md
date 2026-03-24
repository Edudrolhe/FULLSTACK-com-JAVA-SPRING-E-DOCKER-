# 🐳 Docker Manager

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-blue?style=for-the-badge&logo=java" alt="Java">
  <img src="https://img.shields.io/badge/Spring_Boot-3.3.3-green?style=for-the-badge&logo=spring" alt="Spring Boot">
  <img src="https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Vite-8.0-purple?style=for-the-badge&logo=vite" alt="Vite">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker" alt="Docker">
</p>

> Aplicação fullstack para gerenciamento de containers Docker via interface web moderna.

## 🚀 Tecnologias

| Backend | Frontend |
|---------|----------|
| Java 21 | React 19 |
| Spring Boot 3.3.3 | Vite 8.0 |
| Docker Java API | CSS Modules |

## 📸 Screenshots

### Página Inicial
![Dashboard](frontend/public/01.png)

### Listagem de Containers
![Containers](frontend/public/02.png)

### Ações de Gerenciamento
![Actions](frontend/public/03.png)

## 📋 Pré-requisitos

- Java 21+
- Maven 3.8+
- Node.js 18+
- Docker Desktop instalado e em execução

## 🛠️ Como Executar

### Backend (Spring Boot)

```bash
# Compilar o projeto
./mvnw clean package -DskipTests

# Executar a aplicação
./mvnw spring-boot:run
```

O backend estará disponível em: `http://localhost:8080`

### Frontend (React + Vite)

```bash
# Acessar o diretório do frontend
cd frontend

# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev
```

O frontend estará disponível em: `http://localhost:5173`

## 📁 Estrutura do Projeto

```
docker-manager/
├── src/                    # Código fonte do backend (Spring Boot)
│   └── main/
│       └── java/
│           └── com/fernandakipper/dockermanager/
├── frontend/              # Frontend (React + Vite)
│   ├── public/            # Arquivos estáticos e imagens
│   └── src/               # Componentes React
├── pom.xml                # Configuração Maven
└── mvnw                   # Maven Wrapper
```

## 🔧 Funcionalidades

- 📊 Dashboard com visualização de containers
- ▶️ Iniciar/Parar containers
- 🗑️ Remover containers
- 🔄 Atualização em tempo real
- 📈 Status de cada container

## 📄 Licença

Este projeto está sob a licença MIT.
