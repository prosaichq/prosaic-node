import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import Prosaic, { type ChartsCreateAccountParams } from './index.js';

describe('chart template account tax codes', () => {
  it('accepts every Australian tax rate code and sends it unchanged', async () => {
    type TaxCode = NonNullable<ChartsCreateAccountParams['taxCode']>;
    expectTypeOf<
      | 'AU_GST_10_INC'
      | 'AU_GST_10_EXP'
      | 'AU_GST_10_CAP'
      | 'AU_GST_0_INC'
      | 'AU_GST_0_EXP'
      | 'AU_GST_0_CAP'
      | 'AU_GST_0_EXPORT'
      | 'AU_GST_0_INPUT'
      | 'AU_GST_0_NONE'
    >().toMatchTypeOf<TaxCode>();

    const fetcher = vi.fn<typeof fetch>(async (_input, init) => {
      expect(JSON.parse(String(init?.body))).toMatchObject({
        taxCode: 'AU_GST_10_CAP',
      });
      return Response.json({ data: {} });
    });
    const client = new Prosaic('test-key', { fetch: fetcher });
    await client.charts.createAccount('chart-id', {
      code: '720',
      taxCode: 'AU_GST_10_CAP',
    });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
