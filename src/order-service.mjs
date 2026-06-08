export class OrderService {
  #orders = new Map();
  #events = [];

  submit(command) {
    validate(command);

    if (this.#orders.has(command.idempotencyKey)) {
      return {
        status: "duplicate",
        order: this.#orders.get(command.idempotencyKey)
      };
    }

    const order = {
      orderId: `ord-${this.#orders.size + 1}`,
      idempotencyKey: command.idempotencyKey,
      accountId: command.accountId,
      symbol: command.symbol,
      side: command.side,
      quantity: command.quantity,
      limitPrice: command.limitPrice,
      state: "accepted",
      acceptedAt: new Date().toISOString()
    };

    this.#orders.set(command.idempotencyKey, order);
    this.#events.push({ type: "order.accepted", orderId: order.orderId, symbol: order.symbol });

    return { status: "accepted", order };
  }

  events() {
    return [...this.#events];
  }
}

function validate(command) {
  if (!command.idempotencyKey) {
    throw new Error("idempotencyKey is required");
  }

  if (command.quantity <= 0) {
    throw new Error("quantity must be positive");
  }

  if (!["BUY", "SELL"].includes(command.side)) {
    throw new Error("side must be BUY or SELL");
  }
}
