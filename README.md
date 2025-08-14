# Product Catalog (Prova Técnica) — .NET 8 + SQLite in-memory + React

## Requisitos atendidos
- .NET **8** (Web API)
- Endpoints:
  - `POST /produto` cria produto (nome, preço, categoria)
  - `GET /produto` lista produtos
- Swagger (documentação em `/swagger`)
- Entity Framework Core com **SQLite in-memory**
- SOLID:
  - **SRP** (Service/Repository/Controller separados)
  - **DIP** (Service depende de `IProductRepository`)
- Código modular (pastas, classes, DTOs)
- Front-end simples em **React (Vite)** consumindo a API
- CORS liberado para `http://localhost:5173`

## Como rodar

### Backend
```bash
cd ProductCatalog_NET8_SQLite/ProductCatalog.Api
dotnet restore
dotnet run
# API:    http://localhost:5187
# Swagger http://localhost:5187/swagger
```

### Frontend
```bash
cd ProductCatalog_NET8_SQLite/product-catalog-web
npm install
npm run dev
# App: http://localhost:5173
```

Se precisar alterar a URL da API no front, crie `.env` na pasta do front:
```
VITE_API_BASE=http://localhost:5187
```

## Estrutura
```
ProductCatalog_NET8_SQLite/
├─ ProductCatalog.Api/ (.NET 8 Web API)
│  ├─ Controllers/
│  ├─ DTOs/
│  ├─ Data/
│  ├─ Models/
│  ├─ Repositories/
│  ├─ Services/
│  └─ Properties/launchSettings.json
└─ product-catalog-web/ (React + Vite)
   └─ src/
      ├─ App.jsx
      ├─ api.js
      └─ main.jsx
```

## Publicar no GitHub
```bash
cd ProductCatalog_NET8_SQLite
git init
git add .
git commit -m "Prova técnica: API .NET 8 + React (SQLite in-memory)"
git branch -M main
git remote add origin https://github.com/<seu_usuario>/product-catalog.git
git push -u origin main
```