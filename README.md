# Cine Pacho Backend

<p align="center">
  <img src="utils/logo.png" alt="Cine Pacho" width="420" />
</p>

## Descripción

Cine Pacho es una plataforma backend para la operación de una cadena de cine con presencia inicial en Bogotá, Cali y Medellín. El proyecto modela la venta de boletas, la reserva temporal de sillas, la facturación electrónica simulada, la gestión de snacks, el control de empleados y el manejo de puntos de fidelidad.

Este repositorio nace como un **monolito modular**: una sola aplicación desplegable, pero organizada por módulos de negocio para mantener el código ordenado, escalable y fácil de mantener.

## Alcance inicial

- Gestión de ciudades y multiplex.
- Compra de boletas en canal físico y web.
- Reserva de silla con expiración de 10 minutos.
- Tipos de silla y precios variables.
- Venta de snacks desde el flujo de empleados.
- Sistema de puntos y redención.
- Evaluación de películas, salas, sillas, snacks y atención.
- Control básico de empleados, cargos, movimientos y cambios de rol.
- Inventario, ventas, clientes y reportes de prueba.

## División por módulos

La aplicación se organizará por dominios funcionales, por ejemplo:

- `auth`: autenticación y permisos.
- `users` y `customers`: usuarios del sistema y clientes finales.
- `cinemas`: ciudades, multiplex, salas y sillas.
- `movies`: películas, programación y evaluación.
- `tickets`: boletas, reservas y facturación.
- `snacks`: productos, ventas e inventario.
- `employees`: cargos, roles, historial y movilidad.
- `loyalty`: puntos, redención y vencimientos.
- `reports`: reportes operativos y de prueba.

## Monolito modular

Un monolito modular concentra toda la lógica en un solo backend, pero separa el negocio en módulos independientes. Eso permite avanzar rápido al inicio, compartir infraestructura común y, al mismo tiempo, evitar que el proyecto crezca desordenado.

## Cómo iniciar

```bash
npm install
npm run start:dev
```

La aplicación levanta por defecto en el puerto `3000`.

## Estructura base

- `src/`: código fuente de la aplicación NestJS.
- `test/`: pruebas end-to-end.
- `utils/logo.png`: logo del proyecto.

## Estado actual

El proyecto está en fase inicial. En esta primera etapa se está definiendo la base técnica, la organización por módulos y el alcance funcional del negocio.
