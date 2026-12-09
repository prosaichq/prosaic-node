import { describe, expect, it, vi } from 'vitest';
import Prosaic from './index.js';

describe('workspace fixed asset types', () => {
  it('creates a type with account codes and template assignments', async () => {
    const fetcher = vi.fn<typeof fetch>(async (input, init) => {
      const url = new URL(String(input));
      expect(url.pathname).toBe('/api/public/v1/workspace-fixed-asset-types');
      expect(init?.method).toBe('POST');
      expect(JSON.parse(String(init?.body))).toEqual({
        name: 'Motor Vehicles',
        depreciationMethod: 'diminishing_value',
        depreciationRate: 30,
        assetAccountCode: '1300',
        accumulatedDepreciationAccountCode: '1310',
        depreciationExpenseAccountCode: '5100',
        privateUseAccountCode: null,
        templateIds: ['template-1'],
        applyToExistingEntities: true,
      });
      return Response.json(
        {
          data: {
            id: 'type-1',
            applied: { entitiesProcessed: 2, typesCreated: 1, typesSkipped: 1 },
          },
        },
        { status: 201 },
      );
    });
    const client = new Prosaic('test-key', { fetch: fetcher });

    const { data } = await client.workspaceFixedAssetTypes.create({
      name: 'Motor Vehicles',
      depreciationMethod: 'diminishing_value',
      depreciationRate: 30,
      assetAccountCode: '1300',
      accumulatedDepreciationAccountCode: '1310',
      depreciationExpenseAccountCode: '5100',
      privateUseAccountCode: null,
      templateIds: ['template-1'],
      applyToExistingEntities: true,
    });

    expect(data.applied?.typesSkipped).toBe(1);
  });

  it('deletes a type by ID', async () => {
    const fetcher = vi.fn<typeof fetch>(async (input, init) => {
      expect(new URL(String(input)).pathname).toBe(
        '/api/public/v1/workspace-fixed-asset-types/type-1',
      );
      expect(init?.method).toBe('DELETE');
      return Response.json({ data: { success: true } });
    });
    const client = new Prosaic('test-key', { fetch: fetcher });

    expect(await client.workspaceFixedAssetTypes.del('type-1')).toEqual({
      data: { success: true },
    });
  });

  it('requires every account code at compile time', () => {
    const client = new Prosaic('test-key', { fetch: vi.fn<typeof fetch>() });
    const create = (): unknown =>
      // @ts-expect-error depreciationExpenseAccountCode is required
      client.workspaceFixedAssetTypes.create({
        name: 'Motor Vehicles',
        depreciationMethod: 'straight_line',
        usefulLifeYears: 5,
        assetAccountCode: '1300',
        accumulatedDepreciationAccountCode: '1310',
        privateUseAccountCode: null,
      });
    expect(create).toBeTypeOf('function');
  });
});
