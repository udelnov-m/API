import { test, expect, request } from '@playwright/test';

const apiBase = process.env.PAYOUT_API_URL;
const token = process.env.TOKEN;
const agentId = process.env.AGENT_ID;
const pointId = process.env.POINT_ID;
let paymentId = process.env.PAYMENT_ID;

test.describe('Qiwi Payout API tests', () => {
  let apiContext;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: apiBase,
      extraHTTPHeaders: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
  });

  test('Get all payments', async () => {
    const response = await apiContext.get(`/v1/agents/${agentId}/points/${pointId}/payments`);
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(Array.isArray(json)).toBe(true);
    if (json.length > 0) {
      expect(json[0]).toHaveProperty('paymentId');
      expect(json[0]).toHaveProperty('status');
      expect(json[0].status).toHaveProperty('value');
    }
  });

  test('Check balance > 0', async () => {
    const response = await apiContext.get(`/v1/agents/${agentId}/points/${pointId}/balance`);
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(json).toHaveProperty('balance');
    expect(parseFloat(json.balance.value)).toBeGreaterThan(0);
  });

  test('Create payment 1 RUB', async () => {
    const body = {
      recipientDetails: { providerCode: "MTS", fields: { account: "79123456789" } },
      amount: { value: "1.00", currency: "RUB" }
    };

    const response = await apiContext.put(`/v1/agents/${agentId}/points/${pointId}/payments/${paymentId}`, { data: body });
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(json).toHaveProperty('paymentId');
    expect(json.amount.value).toBe("1.00");
    expect(json.amount.currency).toBe("RUB");

    paymentId = json.paymentId; // используем в следующем тесте
  });

  test('Execute payment', async () => {
    const response = await apiContext.post(`/v1/agents/${agentId}/points/${pointId}/payments/${paymentId}/execute`);
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(json).toHaveProperty('status');
    expect(json.status).toHaveProperty('value');
    expect(["IN_PROGRESS", "COMPLETED"]).toContain(json.status.value);
  });
});