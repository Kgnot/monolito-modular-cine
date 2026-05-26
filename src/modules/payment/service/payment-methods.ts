export interface PaymentMethod {
  id: number;
  code: string;
}

const PAYMENT_METHODS: Record<number, PaymentMethod> = {
  1: { id: 1, code: "CREDIT_CARD" },
  2: { id: 2, code: "DEBIT_CARD" },
  3: { id: 3, code: "CASH" },
};

export function resolvePaymentMethod(methodId: number): PaymentMethod {
  const method = PAYMENT_METHODS[methodId];

  if (!method) {
    throw new Error(`Unsupported payment method id: ${methodId}`);
  }

  return method;
}

