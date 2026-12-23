// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Brapi from 'brapi';

const client = new Brapi({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource positions', () => {
  test('retrieve: only required params', async () => {
    const responsePromise = client.v2.futures.options.positions.retrieve({
      expirationDate: '2027-09-15',
      underlying: 'CCM',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieve: required and optional params', async () => {
    const response = await client.v2.futures.options.positions.retrieve({
      expirationDate: '2027-09-15',
      underlying: 'CCM',
      date: 'date',
      maxStrike: 0,
      minStrike: 0,
      side: 'call',
    });
  });

  test('history: only required params', async () => {
    const responsePromise = client.v2.futures.options.positions.history({ symbol: 'CCMU27P006200' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('history: required and optional params', async () => {
    const response = await client.v2.futures.options.positions.history({
      symbol: 'CCMU27P006200',
      endDate: '2026-12-21',
      sortOrder: 'asc',
      startDate: '2026-12-01',
    });
  });
});
