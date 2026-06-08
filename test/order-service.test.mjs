import test from "node:test";
import assert from "node:assert/strict";
import { OrderService } from "../src/order-service.mjs";

test("order service accepts unique orders and rejects duplicate idempotency keys", () => {
  const service = new OrderService();
  const command = {
    idempotencyKey: "idem-1",
    accountId: "acct-1",
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    limitPrice: 210
  };

  const first = service.submit(command);
  const second = service.submit(command);

  assert.equal(first.status, "accepted");
  assert.equal(second.status, "duplicate");
  assert.equal(service.events().length, 1);
});
