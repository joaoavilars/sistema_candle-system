# Sistema de Gerenciamento de Estoque

Sistema completo para gestão de estoque desenvolvido para o Rito de Hestia.

## 🚀 Tecnologias Principais

**Frontend:**
- React.js
- Vite
- Styled Components
- React Router

**Backend:**
- Go (Golang)
- PostgreSQL (via Docker)

**Infraestrutura:**
- Docker
- Docker Compose

## 📦 Como Executar

1. Clone o repositório
2. Certifique-se de ter Docker instalado
3. Execute:
```bash
docker-compose up -d
```

4. Acesse o frontend em:
```bash
http://localhost:5173
```

5. A API estará disponível em:
```bash
http://localhost:8080
```

## 🗂 Estrutura do Projeto

```
sistema/
├── backend/       # Código backend em Go
├── frontend/      # Aplicação React
└── docker-compose.yml # Configuração Docker
```

## 💻 Funcionalidades Principais

- Cadastro de itens no estoque
- Gestão de fornecedores
- Controle de quantidades e custos
- Upload de imagens dos produtos
