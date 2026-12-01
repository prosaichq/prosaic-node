import type {
  EntityAccountsApplyChangesParams,
  EntityAccountsApplyChangesResponse,
  EntityAccountsPreviewChangesParams,
  EntityAccountsPreviewChangesResponse,
  Prosaic,
} from '../src/index.js';

/** Use the saved template ID when the entity has one. */
export const exampleChanges: EntityAccountsPreviewChangesParams = {
  expectedTemplateId: null,
  updates: [{ code: '510', changes: { code: '511', mappedCode: 'Xero-5A' } }],
  creations: [
    {
      code: '620',
      name: 'Repairs',
      taxCode: 'NZ_GST_0_NONE',
      reporting: { groupKey: 'exp.operating', categoryKey: null },
    },
  ],
};

/** Preview a batch and show its rows to the person reviewing the changes. */
export async function previewEntityChartChanges(
  client: Prosaic,
  entityId: string,
  changes: EntityAccountsPreviewChangesParams,
): Promise<EntityAccountsPreviewChangesResponse> {
  return client.entityAccounts.previewChanges(entityId, changes);
}

/** Apply the reviewed batch. Keep the same key and payload if you retry this request. */
export async function applyReviewedEntityChartChanges(
  client: Prosaic,
  entityId: string,
  changes: EntityAccountsPreviewChangesParams,
  preview: EntityAccountsPreviewChangesResponse['data'],
  idempotencyKey: string,
): Promise<EntityAccountsApplyChangesResponse> {
  return client.entityAccounts.applyChanges(entityId, {
    ...changes,
    previewToken: preview.previewToken,
    idempotencyKey,
  });
}

// On a stale preview, preview again and review the new result before applying.

// @ts-expect-error Apply requires a preview token.
const missingPreviewToken: EntityAccountsApplyChangesParams = {
  ...exampleChanges,
  idempotencyKey: 'chart-batch-001',
};
// @ts-expect-error Apply requires an idempotency key.
const missingIdempotencyKey: EntityAccountsApplyChangesParams = {
  ...exampleChanges,
  previewToken: 'chart-preview-token',
};
void [missingPreviewToken, missingIdempotencyKey];
