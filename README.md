# 🚀 Curso Full Stack — Luis Alberto García Martínez

![CI](https://github.com/luisG981/Curso-Full-Stack/actions/workflows/ci.yml/badge.svg)
![Node](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Docker](https://img.shields.io/badge/Docker-ready-blue?logo=docker)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## 🧩 Descripción general

Este repositorio contiene el **entorno de desarrollo completo** para el curso **Full Stack Sr**, impartido por **Luis Alberto García Martínez**.  
Está diseñado para que tanto alumnos como instructores trabajen sobre un mismo ambiente **estandarizado, escalable y moderno**, utilizando tecnologías de **frontend, backend, bases de datos y DevOps**.

Cada módulo del curso se integra en un mismo stack usando **Docker Compose**, permitiendo levantar todo el entorno en minutos.

---

## 🧱 Stack Tecnológico

| Capa | Tecnología | Descripción |
|------|-------------|--------------|
| **Frontend** | React + Vite + Vitest + Testing Library | SPA moderna con pruebas unitarias |
| **Backend** | Node.js + Express + JWT + GraphQL (Apollo) | API REST y GraphQL con autenticación |
| **Base de Datos** | PostgreSQL + MongoDB | SQL y NoSQL integrados para prácticas reales |
| **DevOps** | Docker + GitHub Actions (CI/CD) | Contenerización y pruebas automáticas |
| **Herramientas extra** | pgAdmin, Mongo Express | Administración visual de datos |

---

## ⚙️ Instalación y Uso

### 🔸 Clonar el repositorio
```bash
git clone https://github.com/luisG981/Curso-Full-Stack.git
cd Curso-Full-Stack


Crear archivo
cp .env.example .env

Levantar todos los servicios
docker compose up -d --build

Esto iniciará:

Frontend: http://localhost:5173

Backend (REST): http://localhost:3000

GraphQL Playground: http://localhost:3000/graphql

pgAdmin: http://localhost:5050

Mongo Express: http://localhost:8081


🔸 Frontend
cd frontend
npm install
npm test

🔸 Backend
cd backend
npm install
npm test



Curso-Full-Stack/
├─ frontend/                 # React + Vite + Testing
│  ├─ src/
│  ├─ tests/
│  └─ Dockerfile
├─ backend/                  # Node + Express + JWT + GraphQL
│  ├─ src/
│  ├─ __tests__/
│  └─ Dockerfile
├─ databases/
│  ├─ postgres/seed.sql
│  └─ mongo/init-mongo.js
├─ .github/workflows/ci.yml  # Integración continua (CI)
├─ docker-compose.yml
├─ .env.example
└─ README.md



GET  /health
GET  /products
POST /products


query {
  products { id name price }
}
mutation {
  addProduct(name: "Headset", price: 1299) { id name price }
}



