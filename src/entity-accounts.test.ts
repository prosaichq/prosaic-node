import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import Prosaic from './index.js';

import type {
  ChartsCreateAccountParams,
  ChartsListAccountsResponse,
  EntityAccountsCreateParams,
  EntityAccountsListResponse,
} from './resources.js';

describe('flat chart account contract', () => {
  it('exposes saved reporting and a complete code on chart writes', () => {
    expectTypeOf<ChartsCreateAccountParams>().not.toHaveProperty('parentCode');
    expectTypeOf<EntityAccountsCreateParams>().not.toHaveProperty('parentCode');
    expectTypeOf<EntityAccountsCreateParams>().not.toHaveProperty('parentAccountId');
    expectTypeOf<EntityAccountsCreateParams>().not.toHaveProperty('parentAccountCode');
    expectTypeOf<EntityAccountsCreateParams>().not.toHaveProperty('parentMappedCode');
    expectTypeOf<EntityAccountsCreateParams['reporting']>().toEqualTypeOf<{
      groupKey: string;
      categoryKey: string | null;
    }>();
  });

  it('returns entity and template accounts without chart parents', () => {
    expectTypeOf<ChartsListAccountsResponse['data'][number]>().not.toHaveProperty('parentId');
    expectTypeOf<EntityAccountsListResponse['data'][number]>().not.toHaveProperty('parentId');
    expectTypeOf<EntityAccountsListResponse['data'][number]>().toHaveProperty('reportGroup');
  });
});

describe('bulk entity chart changes', () => {
  const batch = {
    expectedTemplateId: null,
    updates: [{ code: '510', changes: { code: '511', mappedCode: 'Xero-5A' } }],
    creations: [
      {
        code: '620',
        name: 'Repairs',
        reporting: { groupKey: 'exp.operating', categoryKey: null },
        taxCode: 'NZ_GST_0_NONE',
      },
    ],
  };

  it('previews and applies the same batch by entity with its token and retry key', async () => {
    const preview = {
      data: { counts: { updates: 1, creations: 1, removals: 0 }, previewToken: 'preview-token' },
    };
    const applied = {
      data: { counts: preview.data.counts, createdAccountIds: ['new-account'] },
    };
    const apply = {
      ...batch,
      previewToken: preview.data.previewToken,
      idempotencyKey: 'batch-001',
    };
    const fetcher = vi
      .fn<typeof fetch>()
      .mockImplementationOnce(async (input, init) => {
        expect(new URL(String(input)).pathname).toBe(
          '/api/public/v1/entities/entity%2Fid/charts/bulk/preview',
        );
        expect(init?.method).toBe('POST');
        expect(new Headers(init?.headers).get('authorization')).toBe('Bearer test-key');
        expect(JSON.parse(String(init?.body))).toEqual(batch);
        return Response.json(preview);
      })
      .mockImplementationOnce(async (input, init) => {
        expect(new URL(String(input)).pathname).toBe(
          '/api/public/v1/entities/entity%2Fid/charts/bulk',
        );
        expect(init?.method).toBe('POST');
        expect(JSON.parse(String(init?.body))).toEqual(apply);
        return Response.json(applied);
      });
    const client = new Prosaic('test-key', { fetch: fetcher });

    const result = await client.entityAccounts.previewChanges('entity/id', batch);
    expect(result).toEqual(preview);
    expect(
      await client.entityAccounts.applyChanges('entity/id', {
        ...batch,
        previewToken: result.data.previewToken,
        idempotencyKey: apply.idempotencyKey,
      }),
    ).toEqual(applied);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('leaves retrying a failed apply to the caller', async () => {
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ error: 'Unavailable' }, { status: 503 }));
    const client = new Prosaic('test-key', { fetch: fetcher, maxNetworkRetries: 2 });
    const apply = { ...batch, previewToken: 'preview-token', idempotencyKey: 'batch-002' };

    await expect(client.entityAccounts.applyChanges('entity', apply)).rejects.toMatchObject({
      status: 503,
    });
    expect(fetcher).toHaveBeenCalledOnce();
  });
});
