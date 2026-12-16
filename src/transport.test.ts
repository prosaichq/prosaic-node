import Prosaic, {
  type BankAccountsLinkResponse,
  type ChartsUpdateParams,
  type ClientsListBankAccountsResponse,
  type ClientsListTransactionsResponse,
  type EntitiesCreateResponse,
  type EntitiesListResponse,
  type EntitiesUpdateResponse,
  type EntityAccountsCreateResponse,
  type EntityAccountsListResponse,
  type EntityAccountsUpdateResponse,
  type BillsRetrieveResponse,
  type InvoicesRetrieveResponse,
  type InvoicesUpdateParams,
  type ReportsTrialBalanceParams,
  type TransactionsListResponse,
} from './index.js';
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { Transport } from './transport.js';
import { AuthenticationError, APIError, ConnectionError, TimeoutError } from './errors.js';

afterEach(() => {
  vi.useRealTimers();
});

function json(body: unknown, status = 200, headers: HeadersInit = {}): Response {
  return Response.json(body, { status, headers });
}

describe('HTTP transport', () => {
  it('requests a trial balance by report group and preserves account classifications', async () => {
    const account = {
      accountCode: '6810',
      reportGroup: { key: 'ass.current', name: 'Current assets' },
      reportCategory: { key: 'ass.bank', name: 'Bank accounts' },
      netBalance: '7500.01',
    };
    const client = new Prosaic('test-key', {
      fetch: async (input, init) => {
        const url = new URL(String(input));
        expect(url.pathname).toBe('/api/public/v1/entities/entity%2Fid/trial-balance');
        expect(url.searchParams.get('groupBy')).toBe('reportGroup');
        expect(init?.method).toBe('GET');
        return json({ accountGroups: [{ type: 'ass.current', accounts: [account] }] });
      },
    });

    const result = await client.reports.trialBalance('entity/id', { groupBy: 'reportGroup' });

    expectTypeOf<Extract<ReportsTrialBalanceParams['groupBy'], 'subtype'>>().toBeNever();
    type Account = (typeof result)['accountGroups'][number]['accounts'][number];
    expectTypeOf<Extract<keyof Account, 'accountSubtype'>>().toBeNever();
    expect(result.accountGroups[0]?.accounts[0]?.reportGroup).toEqual(account.reportGroup);
    expect(result.accountGroups[0]?.accounts[0]?.reportCategory).toEqual(account.reportCategory);
    expect(result.accountGroups[0]?.accounts[0]?.netBalance).toBe('7500.01');
  });

  it('sends explicit template roles and exposes saved roles on reads', async () => {
    const params: ChartsUpdateParams = {
      accounts: [{ code: '8500', description: 'Tax control', isIncluded: true, systemRole: 'GST' }],
    };
    expectTypeOf<Extract<keyof ChartsUpdateParams, 'includeSystemAccounts'>>().toBeNever();
    const client = new Prosaic('test-key', {
      fetch: async (input, init) => {
        const path = new URL(String(input)).pathname;
        expect(new Headers(init?.headers).get('authorization')).toBe('Bearer test-key');
        if (path.endsWith('/update')) {
          expect(path).toBe('/api/public/v1/charts/chart%2Fid/update');
          expect(init?.method).toBe('POST');
          expect(JSON.parse(String(init?.body))).toEqual(params);
          return json({
            data: { id: 'chart/id', name: 'Firm chart', description: null, entitiesUpdated: 0 },
          });
        }
        expect(path).toBe('/api/public/v1/charts/chart%2Fid');
        expect(init?.method).toBe('GET');
        return json({
          data: [
            { id: 'account-tax', code: '220', systemRole: 'GST' },
            { id: 'ordinary', code: '8500', systemRole: null },
          ],
        });
      },
    });
    const updated = await client.charts.update('chart/id', params);
    expect(updated.data.id).toBe('chart/id');
    const result = await client.charts.listAccounts('chart/id');
    type TemplateAccount = (typeof result)['data'][number];
    type EntityAccount = EntityAccountsListResponse['data'][number];
    type AccountKeys<T> = T extends object ? keyof T : never;
    type NestedEntityAccount = NonNullable<
      | ClientsListBankAccountsResponse['data'][number]['entityAccount']
      | ClientsListTransactionsResponse['data'][number]['bankAccount']['entityAccount']
      | BankAccountsLinkResponse['data'][number]['entityAccount']
      | EntitiesUpdateResponse['data']['bankAccounts'][number]['entityAccount']
      | EntitiesListResponse['data'][number]['bankAccounts'][number]['entityAccount']
      | EntitiesCreateResponse['data']['bankAccounts'][number]['entityAccount']
    >;
    type EntityChartAccount =
      | EntityAccount
      | EntityAccountsCreateResponse['data']
      | EntityAccountsUpdateResponse['data']
      | NestedEntityAccount;
    expectTypeOf<
      Extract<
        keyof TemplateAccount | AccountKeys<EntityChartAccount>,
        'subtype' | 'isIncluded' | 'isSystem'
      >
    >().toBeNever();
    expectTypeOf<Pick<TemplateAccount, 'systemRole'>>().toEqualTypeOf<{
      systemRole: string | null;
    }>();
    expectTypeOf<Extract<keyof TemplateAccount, 'isInterEntity'>>().toBeNever();
    expectTypeOf<Pick<EntityChartAccount, 'systemRole' | 'isInterEntity'>>().toEqualTypeOf<{
      systemRole: string | null;
      isInterEntity: boolean;
    }>();
    expect(result.data[0]?.systemRole).toBe('GST');
    expect(result.data[1]?.systemRole).toBeNull();
  });

  it('passes the entity chart filter and preserves the two account indicators', async () => {
    const ordinary = { id: 'ordinary', code: '4000', systemRole: null, isInterEntity: false };
    const accounts = [
      ordinary,
      { id: 'gst', code: '8500', systemRole: 'GST', isInterEntity: false },
      { id: 'transfer', code: '9001', systemRole: null, isInterEntity: true },
    ];
    const client = new Prosaic('test-key', {
      /**
       * Simulate chart responses with and without the optional filter.
       * The fixture checks that the SDK forwards the filter and passes the server's account indicators through to the caller.
       *
       * @example
       * // GET /api/public/v1/entities/entity%2Fid/charts?includeSystem=false
       * // Returns only the ordinary account.
       */
      fetch: async (input, init) => {
        const url = new URL(String(input));
        expect(url.pathname).toBe('/api/public/v1/entities/entity%2Fid/charts');
        expect(init?.method).toBe('GET');
        if (!url.searchParams.has('includeSystem')) return json({ data: accounts, count: 3 });
        expect(url.searchParams.get('includeSystem')).toBe('false');
        return json({ data: [ordinary], count: 1 });
      },
    });

    await expect(client.entityAccounts.list('entity/id')).resolves.toEqual({
      data: accounts,
      count: 3,
    });
    await expect(
      client.entityAccounts.list('entity/id', { includeSystem: 'false' }),
    ).resolves.toEqual({ data: [ordinary], count: 1 });
  });

  it('preserves the optional legacy field on the entity transactions list', () => {
    type LinkedBankAccount = Extract<
      TransactionsListResponse['data'][number]['bankAccount'],
      { entityAccount: unknown }
    >;
    type Account = NonNullable<LinkedBankAccount['entityAccount']>;
    expectTypeOf<Pick<Account, 'isIncluded'>>().toEqualTypeOf<{ isIncluded?: boolean }>();
    expectTypeOf<Extract<keyof Account, 'isSystem'>>().toBeNever();
    expectTypeOf<Pick<Account, 'systemRole' | 'isInterEntity'>>().toEqualTypeOf<{
      systemRole: string | null;
      isInterEntity: boolean;
    }>();
  });

  it('sends invoice line tags and line ids, and reads tags back on invoice and bill lines', async () => {
    const line = {
      id: 'line-1',
      description: 'Rent',
      quantity: '1',
      unitPrice: '100',
      taxRateCode: 'NZ_GST_15_EXP',
    };
    const client = new Prosaic('test-key', {
      /**
       * Echo the sent lines back as the server would, each with its tags.
       *
       * @example
       * // PATCH /api/public/v1/entities/entity-1/invoices/invoice-1
       * // Returns the invoice with dimensionOptionIds on each line.
       */
      fetch: async (input, init) => {
        expect(new URL(String(input)).pathname).toBe(
          '/api/public/v1/entities/entity-1/invoices/invoice-1',
        );
        expect(init?.method).toBe('PATCH');
        expect(JSON.parse(String(init?.body))).toEqual({
          lines: [
            { ...line, dimensionOptionIds: ['option-1'] },
            { ...line, id: 'line-2' },
          ],
        });
        return json({
          data: {
            id: 'invoice-1',
            lines: [
              { id: 'line-3', dimensionOptionIds: ['option-1'] },
              { id: 'line-4', dimensionOptionIds: ['option-2'] },
            ],
          },
        });
      },
    });
    // The second line sends only its id, so it keeps the tags it already has.
    const params: InvoicesUpdateParams = {
      lines: [
        { ...line, dimensionOptionIds: ['option-1'] },
        { ...line, id: 'line-2' },
      ],
    };

    const { data } = await client.invoices.update('entity-1', 'invoice-1', params);

    expect(data.lines.map((saved) => saved.dimensionOptionIds)).toEqual([
      ['option-1'],
      ['option-2'],
    ]);
    expectTypeOf<
      InvoicesRetrieveResponse['data']['lines'][number]['dimensionOptionIds']
    >().toEqualTypeOf<string[]>();
    expectTypeOf<
      BillsRetrieveResponse['data']['lines'][number]['dimensionOptionIds']
    >().toEqualTypeOf<string[]>();
  });

  it('sends bearer auth, workspace overrides and comma-separated query filters while preserving the envelope', async () => {
    const fetcher = vi.fn<typeof fetch>(async (input, init) => {
      const url = new URL(String(input));
      const headers = new Headers(init?.headers);
      expect(url.pathname).toBe('/api/public/v1/entities/entity%2Fid/ledger');
      expect(url.searchParams.get('accountIds')).toBe('a,b');
      expect(url.searchParams.get('includeVoided')).toBe('false');
      expect(url.searchParams.has('unset')).toBe(false);
      expect(headers.get('authorization')).toBe('Bearer request-token');
      expect(headers.get('x-workspace-id')).toBe('workspace-2');
      expect(init?.redirect).toBe('manual');
      return json({ data: [{ amount: '9007199254740993.01', date: '2026-04-01' }] }, 200, {
        'x-request-id': 'request-1',
      });
    });
    const transport = new Transport({
      apiKey: 'prsk_test',
      workspaceId: 'workspace-1',
      fetch: fetcher,
    });
    const result = await transport.request(
      'GET',
      '/api/public/v1/entities/entity%2Fid/ledger',
      {
        query: { accountIds: ['a', 'b'], includeVoided: false, unset: undefined },
      },
      { accessToken: 'request-token', workspaceId: 'workspace-2' },
    );
    expect(result.data).toEqual({ data: [{ amount: '9007199254740993.01', date: '2026-04-01' }] });
    expect(result.requestId).toBe('request-1');
    expect(result.response.status).toBe(200);
  });

  it.each(['apiKey', 'accessToken'] as const)(
    'supports %s without rewriting the credential',
    async (auth) => {
      const transport = new Transport({
        [auth]: 'opaque-token',
        fetch: async (_input, init) => {
          expect(new Headers(init?.headers).get('authorization')).toBe('Bearer opaque-token');
          return json({ data: { id: 'user-1' } });
        },
      });
      expect((await transport.request('GET', '/api/public/v1/me')).data).toEqual({
        data: { id: 'user-1' },
      });
    },
  );

  it('evaluates a token provider for each request', async () => {
    let current = 'first';
    const seen: string[] = [];
    const transport = new Transport({
      accessToken: () => current,
      fetch: async (_input, init) => {
        seen.push(new Headers(init?.headers).get('authorization') ?? '');
        return json({});
      },
    });
    await transport.request('GET', '/api/public/v1/me');
    current = 'rotated';
    await transport.request('GET', '/api/public/v1/me');
    expect(seen).toEqual(['Bearer first', 'Bearer rotated']);
  });

  it('bounds a hanging token provider by the request deadline without sending a request', async () => {
    vi.useFakeTimers();
    const fetcher = vi.fn<typeof fetch>();
    const transport = new Transport({
      accessToken: () => new Promise<string>(() => {}),
      fetch: fetcher,
      timeout: 10,
    });
    let failure: unknown;
    void transport.request('GET', '/api/public/v1/me').catch((error: unknown) => {
      failure = error;
    });
    await vi.advanceTimersByTimeAsync(10);
    expect(failure).toBeInstanceOf(TimeoutError);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it.each([301, 302, 307, 308])(
    'does not follow HTTP %i redirects with credentials',
    async (status) => {
      const fetcher = vi.fn<typeof fetch>(
        async () =>
          new Response(null, { status, headers: { location: 'https://elsewhere.example' } }),
      );
      const transport = new Transport({ apiKey: 'prsk_test', fetch: fetcher });
      await expect(transport.request('GET', '/api/public/v1/me')).rejects.toMatchObject({ status });
      expect(fetcher).toHaveBeenCalledTimes(1);
    },
  );

  it('exposes API status, code, validation details and request id without request credentials', async () => {
    const transport = new Transport({
      apiKey: 'private-key',
      fetch: async () =>
        json(
          { error: 'Bad input', code: 'VALIDATION_ERROR', details: { errors: ['Invalid'] } },
          400,
          { 'x-request-id': 'r1' },
        ),
    });
    const error = await transport
      .request('POST', '/api/public/v1/entities', { body: { secret: 'private-body' } })
      .catch((cause: unknown) => cause);
    expect(error).toBeInstanceOf(APIError);
    expect(error).toMatchObject({
      status: 400,
      code: 'VALIDATION_ERROR',
      requestId: 'r1',
      details: { errors: ['Invalid'] },
    });
    expect(JSON.stringify(error)).not.toMatch(/private-key|private-body/);
  });

  it('types authentication failures and handles non-JSON errors without echoing an HTML page', async () => {
    const auth = new Transport({
      apiKey: 'test',
      fetch: async () => json({ error: 'Unauthorized' }, 401),
    });
    await expect(auth.request('GET', '/api/public/v1/me')).rejects.toBeInstanceOf(
      AuthenticationError,
    );
    const proxy = new Transport({
      apiKey: 'test',
      maxNetworkRetries: 0,
      fetch: async () => new Response('<html>proxy details</html>', { status: 502 }),
    });
    await expect(proxy.request('GET', '/api/public/v1/me')).rejects.toMatchObject({
      status: 502,
      message: 'Prosaic API request failed (502)',
    });
  });

  it('retries safe reads on rate limits and respects Retry-After', async () => {
    vi.useFakeTimers();
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(json({ error: 'Rate limited' }, 429, { 'retry-after': '2' }))
      .mockResolvedValueOnce(json({ data: ['ok'] }));
    const transport = new Transport({ apiKey: 'test', fetch: fetcher, maxNetworkRetries: 1 });
    const request = transport.request('GET', '/api/public/v1/entities');
    await vi.advanceTimersByTimeAsync(1999);
    expect(fetcher).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect((await request).data).toEqual({ data: ['ok'] });
  });

  it.each(['POST', 'PATCH', 'DELETE'] as const)(
    'never replays a %s after a server or connection failure',
    async (method) => {
      const fetcher = vi.fn<typeof fetch>(async () => json({ error: 'Unknown outcome' }, 503));
      const transport = new Transport({ apiKey: 'test', maxNetworkRetries: 2, fetch: fetcher });
      await expect(
        transport.request(method, '/api/public/v1/entities', { body: { name: 'Entity' } }),
      ).rejects.toMatchObject({ status: 503 });
      expect(fetcher).toHaveBeenCalledTimes(1);
    },
  );

  it('enforces a request deadline and supports caller cancellation during a fetch', async () => {
    const fetcher: typeof fetch = async (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
      });
    const transport = new Transport({
      apiKey: 'test',
      fetch: fetcher,
      timeout: 10,
      maxNetworkRetries: 0,
    });
    await expect(transport.request('GET', '/api/public/v1/me')).rejects.toBeInstanceOf(
      TimeoutError,
    );
    const controller = new AbortController();
    const cancelled = transport.request(
      'GET',
      '/api/public/v1/me',
      {},
      { signal: controller.signal, timeout: 1000 },
    );
    const assertion = expect(cancelled).rejects.toMatchObject({ name: 'AbortError' });
    controller.abort();
    await assertion;
  });

  it('lets fetch create multipart boundaries and preserves file bytes', async () => {
    const form = new FormData();
    form.append('file', new File(['invoice bytes'], 'invoice.pdf', { type: 'application/pdf' }));
    const transport = new Transport({
      apiKey: 'test',
      fetch: async (_input, init) => {
        expect(new Headers(init?.headers).has('content-type')).toBe(false);
        const form = init?.body;
        if (!(form instanceof FormData)) throw new Error('Expected multipart form');
        const file = form.get('file') as File;
        expect(file.name).toBe('invoice.pdf');
        expect(await file.text()).toBe('invoice bytes');
        return json({ id: 'file-1' }, 201);
      },
    });
    expect(
      (await transport.request('POST', '/api/public/v1/entities/e/files/upload', { body: form }))
        .data,
    ).toEqual({ id: 'file-1' });
  });

  it('rejects unsafe origins and paths before a credential can leave the API', async () => {
    expect(() => new Transport({ apiKey: 'test', baseUrl: 'http://example.com' })).toThrow(/HTTPS/);
    expect(
      () => new Transport({ apiKey: 'test', baseUrl: 'https://user:password@example.com' }),
    ).toThrow(/origin/);
    const fetcher = vi.fn<typeof fetch>();
    const transport = new Transport({
      apiKey: 'test',
      baseUrl: 'http://127.0.0.1:3000',
      fetch: fetcher,
    });
    for (const path of [
      'https://evil.example',
      '//evil.example',
      '/api/auth/token',
      '/api/public/v1/../admin',
      '/api/public/v1/%2e%2e/admin',
      '/api/public/v1/me?token=secret',
    ]) {
      await expect(transport.request('GET', path)).rejects.toThrow(/path/);
    }
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('rejects malformed success JSON and maps network errors without leaking their messages', async () => {
    const malformed = new Transport({
      apiKey: 'test',
      fetch: async () =>
        new Response('{broken', { headers: { 'content-type': 'application/json' } }),
    });
    await expect(malformed.request('GET', '/api/public/v1/me')).rejects.toMatchObject({
      name: 'InvalidResponseError',
    });
    const failed = new Transport({
      apiKey: 'test',
      maxNetworkRetries: 0,
      fetch: async () => {
        throw new Error('private-key in network error');
      },
    });
    await expect(failed.request('GET', '/api/public/v1/me')).rejects.toBeInstanceOf(
      ConnectionError,
    );
    await expect(failed.request('GET', '/api/public/v1/me')).rejects.not.toThrow(/private-key/);
  });
});
