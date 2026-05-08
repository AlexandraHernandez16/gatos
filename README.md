# 🐱 GatosApp — Sistema de Gestión Felina

## Descripción

**GatosApp** es una aplicación web fullstack para la gestión de registros de gatos. Permite registrar, consultar, actualizar y eliminar gatos a través de una API REST desarrollada con Django REST Framework, consumida por un frontend moderno construido en React con Bootstrap.

---

## Tecnologías utilizadas

### Backend
| Tecnología | Versión | Descripción |
|---|---|---|
| Python | 3.14 | Lenguaje principal del backend |
| Django | 5.0 | Framework web |
| Django REST Framework | 3.14 | Construcción de la API REST |
| django-cors-headers | 4.3 | Manejo de CORS para el frontend |
| mysqlclient | 2.2 | Conector para MySQL |
| python-decouple | 3.8 | Gestión de variables de entorno (.env) |
| MySQL | 8+ | Base de datos relacional |

### Frontend
| Tecnología | Versión | Descripción |
|---|---|---|
| React | 19.2.4 | Biblioteca de UI |
| Vite | 5.4.21 | Bundler y servidor de desarrollo |
| Bootstrap | 5.3.8 | Framework CSS para estilos y componentes |
| Axios | 1.13.2 | Cliente HTTP para consumir la API |

---

## Funcionalidades

- ✅ **Registro de gatos** — Modal elegante con validación de campos obligatorios
- ✅ **Consulta de gatos** — Vista en tarjetas (cards) con información detallada y buscador en tiempo real
- ✅ **Actualización de gatos** — Modal de edición pre-cargado con datos actuales
- ✅ **Eliminación de gatos** — Modal de confirmación para evitar borrados accidentales
- ✅ **Alertas de éxito y error** — Notificaciones flotantes con auto-cierre
- ✅ **Estadísticas** — Conteo total, machos y hembras
- ✅ **Variables de entorno** — Credenciales y configuración sensible gestionadas con `.env` (nunca en el repositorio)

### Campos del modelo Cat
| Campo | Tipo | Requerido | Descripción |
|---|---|---|---|
| `name` | CharField | ✅ | Nombre del gato |
| `breed` | CharField | ✅ | Raza |
| `age` | PositiveIntegerField | ✅ | Edad en meses |
| `color` | CharField | ✅ | Color del pelaje |
| `weight` | DecimalField | ✅ | Peso en kg |
| `gender` | CharField | ✅ | Macho / Hembra |
| `description` | TextField | ❌ | Descripción adicional |

---

## Endpoints de la API

Base URL: `http://localhost:8000/api/`

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/cats/` | Listar todos los gatos |
| `POST` | `/api/cats/` | Registrar un nuevo gato |
| `GET` | `/api/cats/{id}/` | Obtener un gato por ID |
| `PUT` | `/api/cats/{id}/` | Actualizar un gato completo |
| `PATCH` | `/api/cats/{id}/` | Actualización parcial |
| `DELETE` | `/api/cats/{id}/` | Eliminar un gato |

### Ejemplo de payload (POST / PUT)
```json
{
  "name": "Michi",
  "breed": "Siamés",
  "age": 12,
  "color": "Crema con café",
  "weight": 3.5,
  "gender": "M",
  "description": "Muy juguetón y cariñoso"
}
```

---

## Instrucciones para ejecutar el proyecto

### Requisitos previos
- Python 3.10+
- Node.js 18+
- MySQL 8+
- pip

---

### 1. Clonar o descargar el proyecto

```bash
cd Desktop
# El proyecto ya está en la carpeta "gatos"
cd gatos
```

### 2. Configurar la base de datos MySQL

Crea la base de datos en MySQL:

```sql
CREATE DATABASE gatos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Configurar las variables de entorno del backend

Copia el archivo de ejemplo y edítalo con tus credenciales:

```bash
cd backend
copy .env.example .env
```

Edita `backend/.env`:

```ini
SECRET_KEY=tu-clave-secreta-aqui
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_ENGINE=django.db.backends.mysql
DB_NAME=gatos
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_HOST=localhost
DB_PORT=3306
```

### 4. Instalar dependencias del backend

```bash
pip install -r requirements.txt
```

### 5. Aplicar migraciones

```bash
python manage.py migrate
```

### 6. Iniciar el servidor Django

```bash
python manage.py runserver
```

El backend estará disponible en: **http://localhost:8000/**

---

### 7. Instalar dependencias del frontend

Abre una nueva terminal:

```bash
cd frontend
npm install
```

### 8. Iniciar el servidor de desarrollo React

```bash
npm run dev
```

El frontend estará disponible en: **http://localhost:3000/**

---

## Evidencias / Capturas de pantalla

### Vista principal — Lista de gatos en cards

![Vista principal](./images/ver-gatos.png)

### Modal de registro / edición
![Modal de registro / edición](./images/modal-registro.png)

### Modal de confirmación de eliminación

![Modal de confirmación de eliminación](./images/confirmacion-eliminar.png)

---

## Estructura del proyecto

```
gatos/                          ← Raíz del proyecto
├── .gitignore
├── README.md
├── backend/                    ← Proyecto Django
│   ├── manage.py
│   ├── requirements.txt        ← Dependencias Python
│   ├── .env                    ← Variables de entorno (NO en git)
│   ├── .env.example            ← Plantilla de variables de entorno
│   ├── gatos/                  ← Configuración de Django
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── cats/                   ← App de gatos (Django)
│       ├── models.py           ← Modelo Cat
│       ├── serializers.py      ← CatSerializer
│       ├── views.py            ← CatViewSet (CRUD)
│       ├── urls.py             ← Rutas de la API
│       └── migrations/
└── frontend/                   ← App React
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── .env                    ← Variables de entorno (NO en git)
    ├── .env.example            ← Plantilla de variables de entorno
    └── src/
        ├── main.jsx
        ├── App.jsx             ← Componente principal
        ├── index.css           ← Estilos personalizados
        ├── services/
        │   └── catService.js   ← Llamadas a la API
        └── components/
            ├── CatCard.jsx     ← Tarjeta de gato
            ├── CatModal.jsx    ← Modal registro/edición
            ├── DeleteModal.jsx ← Modal confirmación eliminar
            └── AlertMessage.jsx← Alertas flotantes
```

---

## ¿Se usó Inteligencia Artificial?

**Sí.** Se utilizó **GitHub Copilot (Claude Sonnet 4.6)** como asistente de programación para:

- Generar la estructura del proyecto Django 
- Diseñar y desarrollar los componentes React 
- Implementar el sistema de alertas flotantes, validación de formularios y búsqueda en tiempo real
