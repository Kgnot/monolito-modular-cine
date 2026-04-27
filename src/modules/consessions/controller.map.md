# Consessions Controllers and Bodies

This document summarizes the current HTTP controllers in the `consessions` module, the request bodies they accept, and how they are intended to be used.

## Common rule

All endpoints require the `city` query parameter.

Supported values:

```ts
enum City {
  CENTRAL = 'central',
  BOGOTA = 'bogota',
  MEDELLIN = 'medellin',
  CALI = 'cali',
}
```

---

## 1. SnackOrderController

Route prefix:

```text
/consessions/snack-orders
```

### Create order

Method:

```http
POST /consessions/snack-orders?city={city}
```

Request body:

```json
{
  "statusId": 1,
  "multiplexId": "uuid-of-multiplex",
  "items": [
    {
      "snackId": "uuid-of-snack",
      "inventoryId": "uuid-of-snack-inventory",
      "quantity": 2,
      "unitPrice": "12000.00"
    }
  ]
}
```

Response body:

```json
{
  "orderId": "uuid-of-order",
  "total": "24000.00"
}
```

Use:
- Creates a new snack order and all its line items in one transaction.
- `statusId` is the initial order status.
- `multiplexId` identifies the multiplex that owns the order.
- Movement type for sale is resolved internally by the use case.
- Each item must include the snack inventory row through `inventoryId`.

### Cancel order

Method:

```http
PATCH /consessions/snack-orders/cancel?city={city}
```

Request body:

```json
{
  "id": "uuid-of-order"
}
```

Response body:

```json
{
  "id": "uuid-of-order",
  "statusId": 2,
  "canceled": true
}
```

Use:
- Cancels an order instead of deleting it.
- `2` is the temporary canceled status id.
- The code contains a TODO to replace it with a real canceled status configuration later.

### Find order by id

Method:

```http
GET /consessions/snack-orders/{id}?city={city}
```

Response body:

```json
{
  "id": "uuid-of-order",
  "statusId": 1,
  "multiplexId": "uuid-of-multiplex",
  "createdAt": "2026-04-27T12:00:00.000Z"
}
```

Use:
- Retrieves one order by its id.

### Find orders

Method:

```http
GET /consessions/snack-orders?city={city}
```

Optional query params:

```text
statusId
multiplexId
```

Examples:

```http
GET /consessions/snack-orders?city=bogota&statusId=1
GET /consessions/snack-orders?city=bogota&multiplexId=uuid-of-multiplex
```

Response body:

```json
[
  {
    "id": "uuid-of-order",
    "statusId": 1,
    "multiplexId": "uuid-of-multiplex",
    "createdAt": "2026-04-27T12:00:00.000Z"
  }
]
```

Use:
- Lists orders.
- Can filter by status or multiplex.

---

## 2. SnackOrderItemController

Route prefix:

```text
/consessions/snack-order-items
```

### Create order item

Method:

```http
POST /consessions/snack-order-items?city={city}
```

Request body:

```json
{
  "id": 1,
  "orderId": "uuid-of-order",
  "snackId": "uuid-of-snack",
  "inventoryId": "uuid-of-snack-inventory",
  "quantity": 2,
  "unitPrice": "12000.00"
}
```

Response body:

```json
{
  "id": 1,
  "orderId": "uuid-of-order",
  "snackId": "uuid-of-snack",
  "inventoryId": "uuid-of-snack-inventory",
  "quantity": 2,
  "unitPrice": "12000.00"
}
```

Use:
- Creates a line item inside a snack order.
- `inventoryId` is required because the item is linked to a specific snack inventory row.

### Delete order item

Method:

```http
DELETE /consessions/snack-order-items/{orderId}/{id}?city={city}
```

Request body:

```json
{}
```

Response body:

```json
{
  "deleted": true,
  "id": 1,
  "orderId": "uuid-of-order"
}
```

Use:
- Deletes one item using the composite identity of `orderId` and `id`.

### Find order item by id

Method:

```http
GET /consessions/snack-order-items/{orderId}/{id}?city={city}
```

Response body:

```json
{
  "id": 1,
  "orderId": "uuid-of-order",
  "snackId": "uuid-of-snack",
  "inventoryId": "uuid-of-snack-inventory",
  "quantity": 2,
  "unitPrice": "12000.00"
}
```

Use:
- Retrieves a single order item.
- Requires both order and line id.

### Find items

Method:

```http
GET /consessions/snack-order-items?city={city}
```

Optional query params:

```text
orderId
snackId
multiplexId
```

Examples:

```http
GET /consessions/snack-order-items?city=bogota&orderId=uuid-of-order
GET /consessions/snack-order-items?city=bogota&snackId=uuid-of-snack
GET /consessions/snack-order-items?city=bogota&multiplexId=uuid-of-multiplex
```

Response body:

```json
[
  {
    "id": 1,
    "orderId": "uuid-of-order",
    "snackId": "uuid-of-snack",
    "inventoryId": "uuid-of-snack-inventory",
    "quantity": 2,
    "unitPrice": "12000.00"
  }
]
```

Use:
- Lists items.
- Can filter by order, snack, or multiplex.

---

## 3. InventoryMovementController

Route prefix:

```text
/consessions/inventory-movements
```

### Create inventory movement

Method:

```http
POST /consessions/inventory-movements?city={city}
```

Request body:

```json
{
  "inventoryId": "uuid-of-snack-inventory",
  "typeId": 1,
  "quantity": 5
}
```

Response body:

```json
{
  "id": "uuid-of-movement",
  "inventoryId": "uuid-of-snack-inventory",
  "typeId": 1,
  "quantity": 5,
  "createdAt": "2026-04-27T12:00:00.000Z"
}
```

Use:
- Records a stock movement for an inventory row.
- Typically used for adjustments, stock additions, or sales movements.

### Delete inventory movement

Method:

```http
DELETE /consessions/inventory-movements/{id}?city={city}
```

Request body:

```json
{}
```

Response body:

```json
{
  "deleted": true,
  "id": "uuid-of-movement"
}
```

Use:
- Removes a movement record by id.
- Intended for privileged/internal usage.

### Find inventory movement by id

Method:

```http
GET /consessions/inventory-movements/{id}?city={city}
```

Response body:

```json
{
  "id": "uuid-of-movement",
  "inventoryId": "uuid-of-snack-inventory",
  "typeId": 1,
  "quantity": 5,
  "createdAt": "2026-04-27T12:00:00.000Z"
}
```

Use:
- Retrieves a single movement.

### Find movements

Method:

```http
GET /consessions/inventory-movements?city={city}
```

Optional query params:

```text
inventoryId
typeId
multiplexId
```

Examples:

```http
GET /consessions/inventory-movements?city=bogota&inventoryId=uuid-of-snack-inventory
GET /consessions/inventory-movements?city=bogota&typeId=1
GET /consessions/inventory-movements?city=bogota&multiplexId=uuid-of-multiplex
```

Response body:

```json
[
  {
    "id": "uuid-of-movement",
    "inventoryId": "uuid-of-snack-inventory",
    "typeId": 1,
    "quantity": 5,
    "createdAt": "2026-04-27T12:00:00.000Z"
  }
]
```

Use:
- Lists movements.
- Can filter by inventory, movement type, or multiplex.

---

## Notes about internal use cases

### PlaceSnackOrderUseCase
This use case is the main flow for creating an order with its items and inventory movements.

Important input shape:

```ts
export type PlaceSnackOrderItem = {
  snackId: string;
  quantity: number;
  inventoryId: string;
  unitPrice: string;
};

export type PlaceSnackOrderCommand = {
  city: City;
  multiplexId: string;
  statusId: number;
  outMovementTypeId: number;
  items: PlaceSnackOrderItem[];
};
```

Use:
- Creates the order.
- Validates stock.
- Stores each order item.
- Stores the inventory movement.

### CancelSnackOrderUseCase
Used by the order controller to cancel an order.

Important command shape:

```ts
export type CancelSnackOrderCommand = {
  city: City;
  orderId: string;
};
```

Use:
- Updates the order status to canceled.
- Temporary canceled status id is `2`.

---

## Quick usage summary

- Use `SnackOrderController` for order lifecycle.
- Use `SnackOrderItemController` for order items.
- Use `InventoryMovementController` for stock movements.
- Always pass `city`.
- Prefer the controller DTOs in this document when building clients.
