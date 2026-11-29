import type Prosaic from '../src/index.js';
import type { BillsCreateFromFileParams, BillsCreateFromFileResponse } from '../src/index.js';

/** Extract one existing PDF/JPEG/PNG in Files into a draft for human review. */
export async function createDraftFromStoredFile(
  client: Prosaic,
  entityId: string,
  fileId: string,
): Promise<BillsCreateFromFileResponse> {
  // A FILE_PROCESSING 409 is unpaid readiness: retain fileId and resubmit
  // deliberately after reading finishes. Never retry an ambiguous timeout.
  return client.bills.createFromFile(entityId, { fileId }, { timeout: 60_000 });
}

function checkDocumentContract(client: Prosaic): void {
  const params: BillsCreateFromFileParams = { fileId: 'UPLOADED_FILE_ID' };
  void client.bills.createFromFile('ENTITY_ID', params, { timeout: 60_000 }).then(({ data }) => {
    data.outcome satisfies 'created' | 'existing' | 'duplicate';
    data.billId satisfies string;
    data.warnings satisfies string[];
  });
  // @ts-expect-error fileId is required.
  void client.bills.createFromFile('ENTITY_ID', {});
  // @ts-expect-error entity ID is required.
  void client.bills.createFromFile({ fileId: 'UPLOADED_FILE_ID' });
  // @ts-expect-error model selection is not a client input.
  void client.bills.createFromFile('ENTITY_ID', { fileId: 'UPLOADED_FILE_ID', model: 'other' });
}
void checkDocumentContract;
