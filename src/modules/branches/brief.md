# Cinema API — Documentación de Endpoints

> Base URL: `http://localhost:3000`

---

## Tipos base

### City

```
"central" | "bogota" | "medellin" | "cali"
```

### Respuesta exitosa

```json
{
  "success": true,
  "data": { },
  "metadata": {
    "timestamp": "2026-05-01T00:00:00.000Z"
  }
}
```

### Respuesta paginada

```json
{
  "success": true,
  "data": [],
  "metadata": {
    "timestamp": "2026-05-01T00:00:00.000Z",
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 100,
      "totalPages": 5,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

### Respuesta de error

```json
{
  "success": false,
  "error": {
    "code": "MULTIPLEX_NOT_FOUND",
    "message": "Multiplex with id xxx not found",
    "statusCode": 404,
    "timestamp": "2026-05-01T00:00:00.000Z",
    "details": [
      {
        "field": "multiplexId",
        "message": "...",
        "code": "..."
      }
    ]
  }
}
```

---

## Branches `/branches`

### `POST /branches`

Crea una nueva sucursal.

**Body**

```json
{
  "name": "Sucursal Centro",
  "lat": 4.6097,
  "lon": -74.0817,
  "city_id": 1,
  "city": "bogota"
}
```

**Respuesta `200` — creado correctamente**

```json
{
  "success": true,
  "data": { },
  "metadata": { "timestamp": "..." }
}
```

**Respuesta `200` — creado con advertencias** *(errores no críticos)*

```json
{
  "success": true,
  "data": {
    "message": "Branch created successfully, but with some issues",
    "issues": ["Descripción del problema no crítico"]
  },
  "metadata": { "timestamp": "..." }
}
```

---

### `GET /branches`

Lista sucursales filtradas por ciudad.

**Query params**

| Param | Tipo   | Requerido | Descripción           |
|-------|--------|-----------|-----------------------|
| `city` | `City` | Sí        | Ciudad a consultar    |

**Respuesta `200`**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Sucursal Centro",
      "address": "Calle 10 #5-20",
      "location": { "lat": 4.6097, "lon": -74.0817 }
    }
  ],
  "metadata": { "timestamp": "..." }
}
```

---

## Multiplex `/multiplex`

### `POST /multiplex`

Crea un nuevo multiplex asociado a una sucursal.

**Body**

```json
{
  "branchId": "uuid",
  "name": "Multiplex Norte",
  "capacity": 500,
  "city": "bogota"
}
```

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Multiplex created" },
  "metadata": { "timestamp": "..." }
}
```

---

### `GET /multiplex`

Lista multiplexes paginados. Requiere al menos `branchId` o `city`.

**Query params**

| Param      | Tipo     | Requerido          | Descripción               |
|------------|----------|--------------------|---------------------------|
| `branchId` | `string` | Uno de los dos     | Filtra por sucursal       |
| `city`     | `City`   | Uno de los dos     | Filtra por ciudad         |
| `page`     | `number` | No (default: `1`)  |                           |
| `pageSize` | `number` | No (default: `20`) |                           |

**Respuesta `200`**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "branchId": "uuid",
      "name": "Multiplex Norte",
      "capacity": 500
    }
  ],
  "metadata": {
    "timestamp": "...",
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 3,
      "totalPages": 1,
      "hasNextPage": false,
      "hasPreviousPage": false
    }
  }
}
```

---

### `PATCH /multiplex/:multiplexId/capacity`

Actualiza la capacidad de un multiplex.

**Path params**

| Param        | Tipo     | Descripción         |
|--------------|----------|---------------------|
| `multiplexId` | `string` | ID del multiplex   |

**Body**

```json
{
  "capacity": 600,
  "city": "bogota"
}
```

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Multiplex capacity updated" },
  "metadata": { "timestamp": "..." }
}
```

---

### `DELETE /multiplex/:multiplexId`

Elimina un multiplex. Elimina en cascada los auditorios y asientos asociados.

**Path params**

| Param        | Tipo     | Descripción        |
|--------------|----------|--------------------|
| `multiplexId` | `string` | ID del multiplex  |

**Query params**

| Param  | Tipo   | Requerido |
|--------|--------|-----------|
| `city` | `City` | Sí        |

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Multiplex deleted" },
  "metadata": { "timestamp": "..." }
}
```

---

## Auditoriums `/auditoriums`

### `POST /auditoriums`

Crea un auditorio en un multiplex. Se puede crear con capacidad plana o con layout de filas.

**Body**

```json
{
  "multiplexId": "uuid",
  "name": "Sala 1",
  "capacity": 100,
  "layout": { "A": 10, "B": 10 },
  "city": "bogota"
}
```

> `capacity` y `layout` son opcionales. Si se envía `layout`, tiene precedencia y los asientos se generan automáticamente.

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Auditorium created" },
  "metadata": { "timestamp": "..." }
}
```

---

### `GET /auditoriums`

Lista auditorios paginados. Requiere al menos `multiplexId` o `branchId`.

**Query params**

| Param        | Tipo     | Requerido          | Descripción                    |
|--------------|----------|--------------------|--------------------------------|
| `multiplexId` | `string` | Uno de los dos    | Filtra por multiplex           |
| `branchId`   | `string` | Uno de los dos     | Filtra por sucursal            |
| `city`       | `City`   | Sí                 | Ciudad                         |
| `page`       | `number` | No (default: `1`)  |                                |
| `pageSize`   | `number` | No (default: `20`) |                                |

**Respuesta `200`**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "multiplexId": "uuid",
      "name": "Sala 1",
      "capacity": 100,
      "status": "active"
    }
  ],
  "metadata": {
    "timestamp": "...",
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 5,
      "totalPages": 1,
      "hasNextPage": false,
      "hasPreviousPage": false
    }
  }
}
```

---

### `PATCH /auditoriums/:auditoriumId/status`

Actualiza el estado de un auditorio.

**Path params**

| Param         | Tipo     | Descripción          |
|---------------|----------|----------------------|
| `auditoriumId` | `string` | ID del auditorio    |

**Body**

```json
{
  "city": "bogota",
  "newState": "active"
}
```

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Auditorium status updated" },
  "metadata": { "timestamp": "..." }
}
```

---

### `DELETE /auditoriums/:auditoriumId`

Elimina un auditorio.

**Path params**

| Param         | Tipo     | Descripción         |
|---------------|----------|---------------------|
| `auditoriumId` | `string` | ID del auditorio   |

**Query params**

| Param  | Tipo   | Requerido |
|--------|--------|-----------|
| `city` | `City` | Sí        |

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Auditorium deleted" },
  "metadata": { "timestamp": "..." }
}
```

---

## Seats `/seats`

### `POST /seats`

Crea un asiento en un auditorio.

**Body**

```json
{
  "auditoriumId": "uuid",
  "column": 1,
  "row": "A",
  "type": "standard",
  "city": "bogota"
}
```

> `type` es opcional.

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Seat created" },
  "metadata": { "timestamp": "..." }
}
```

---

### `GET /seats`

Lista asientos de un auditorio con paginación.

**Query params**

| Param         | Tipo     | Requerido          | Descripción        |
|---------------|----------|--------------------|--------------------|
| `auditoriumId` | `string` | Sí                | ID del auditorio   |
| `city`        | `City`   | Sí                 | Ciudad             |
| `page`        | `number` | No (default: `1`)  |                    |
| `pageSize`    | `number` | No (default: `20`) |                    |

**Respuesta `200`**

```json
{
  "success": true,
  "data": [ ],
  "metadata": {
    "timestamp": "...",
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 80,
      "totalPages": 4,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

---

### `PUT /seats/:auditoriumId/seats/:column/:row`

Actualiza el tipo de un asiento específico.

**Path params**

| Param         | Tipo     | Descripción               |
|---------------|----------|---------------------------|
| `auditoriumId` | `string` | ID del auditorio         |
| `column`      | `number` | Número de columna         |
| `row`         | `string` | Letra de fila (ej: `"A"`) |

**Body**

```json
{
  "type": "vip",
  "city": "bogota"
}
```

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Seat type updated" },
  "metadata": { "timestamp": "..." }
}
```

---

### `DELETE /seats/:auditoriumId/seats/:column/:row`

Elimina un asiento específico.

**Path params**

| Param         | Tipo     | Descripción               |
|---------------|----------|---------------------------|
| `auditoriumId` | `string` | ID del auditorio         |
| `column`      | `number` | Número de columna         |
| `row`         | `string` | Letra de fila (ej: `"A"`) |

**Query params**

| Param  | Tipo   | Requerido |
|--------|--------|-----------|
| `city` | `City` | Sí        |

**Respuesta `200`**

```json
{
  "success": true,
  "data": { "message": "Seat deleted" },
  "metadata": { "timestamp": "..." }
}
```

---

## Errores comunes

| Status | Causa típica                                              |
|--------|-----------------------------------------------------------|
| `400`  | Parámetros faltantes o inválidos en body o query          |
| `404`  | Recurso no encontrado (branch, multiplex, auditorio, seat)|
| `500`  | Error interno o violación de constraint en base de datos  |

Los errores son manejados por filtros de excepción por dominio: `BranchesExceptionFilter`, `MultiplexExceptionFilter`, `AuditoriumExceptionFilter`, `SeatExceptionFilter`, `PersistenceExceptionFilter`, `InfrastructureExceptionFilter`.