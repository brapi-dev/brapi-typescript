// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Brapi from 'brapi';

const client = new Brapi({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource options', () => {
  test('chain: only required params', async () => {
    const responsePromise = client.v2.futures.options.chain({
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

  test('chain: required and optional params', async () => {
    const response = await client.v2.futures.options.chain({
      expirationDate: '2027-09-15',
      underlying: 'CCM',
      date: 'date',
      maxStrike: 0,
      minStrike: 0,
      side: 'call',
    });
  });

  test('expirations: only required params', async () => {
    const responsePromise = client.v2.futures.options.expirations({ underlying: 'CCM' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('expirations: required and optional params', async () => {
    const response = await client.v2.futures.options.expirations({
      underlying: 'CCM',
      includeExpired: 'true',
    });
  });

  test('historical: only required params', async () => {
    const responsePromise = client.v2.futures.options.historical({ symbol: 'CCMU27P006200' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('historical: required and optional params', async () => {
    const response = await client.v2.futures.options.historical({
      symbol: 'CCMU27P006200',
      endDate: '2026-12-21',
      sortOrder: 'asc',
      startDate: '2026-12-01',
    });
  });

  test('strikes: only required params', async () => {
    const responsePromise = client.v2.futures.options.strikes({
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

  test('strikes: required and optional params', async () => {
    const response = await client.v2.futures.options.strikes({
      expirationDate: '2027-09-15',
      underlying: 'CCM',
      side: 'call',
    });
  });
});
