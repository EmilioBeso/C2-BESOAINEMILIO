# USM Events

Aplicación web de gestión de eventos universitarios construida con **Nuxt 4** + **Prisma** + **MySQL (XAMPP)**.

## Requisitos previos

- Node.js 18+
- XAMPP con MySQL corriendo

---

## Configuración inicial

### 1. Crear la base de datos en XAMPP

- Abre **XAMPP Control Panel** → inicia **Apache** y **MySQL**
- Ve a `http://localhost/phpmyadmin`
- Crea una nueva base de datos llamada `usm_eventos` (cotejamiento: `utf8mb4_unicode_ci`)

### 2. Crear archivo `.env`

Copia `.env.example` como `.env` y ajusta los valores:

```
DATABASE_URL="mysql://root:@localhost:3306/usm_eventos"
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Generar el cliente Prisma

```bash
npx prisma generate --config prisma.config.ts
```

### 5. Aplicar migraciones (crea las tablas)

```bash
npx prisma migrate deploy --config prisma.config.ts
```

### 6. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La app queda en `http://localhost:3000`

---

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio — muestra los 4 primeros eventos como tarjetas |
| `/eventos` | Lista pública de todos los eventos con botón de inscripción |
| `/admin` | Panel de staff — agregar eventos y gestionar inscripciones |

## Imágenes de eventos

Las imágenes de la carpeta `public/imag/` del proyecto original (C1) se pueden reutilizar.
Al agregar un evento desde Admin, en el campo **URL de imagen** ingresa rutas como:
- `/imag/folclorUSM.jpg`
- `/imag/teatroUSM.jpg`
- O cualquier URL externa `https://...`

Si el campo queda vacío, se mostrará la imagen por defecto de USM.
