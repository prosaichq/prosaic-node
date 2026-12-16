import type Prosaic from '../src/index.js';
import type {
  TransactionsReconcileBulkParams,
  TransactionsReconcileParams,
  TransactionsReconcileResponse,
  InvoicesCreateDraftParams,
  InvoicesUpdateParams,
  InvoicesUpdateResponse,
} from '../src/index.js';

/** Save an incomplete draft for review; this never finalises or emails it. */
export async function prepareInvoice(
  client: Prosaic,
  entityId: string,
  fields: InvoicesCreateDraftParams,
): Promise<string> {
  const { data: draft } = await client.invoices.createDraft(entityId, fields);
  return draft.id;
}

/** Finalise only after the caller has reviewed the saved draft and its intended number. */
export async function finaliseReviewedInvoice(
  client: Prosaic,
  entityId: string,
  invoiceId: string,
  confirmedInvoiceNumber?: string,
): Promise<InvoicesUpdateResponse> {
  return client.invoices.update(entityId, invoiceId, {
    status: 'FINALISED',
    ...(confirmedInvoiceNumber === undefined ? {} : { invoiceNumber: confirmedInvoiceNumber }),
  });
}

/**
 * Record a bank receipt as a payment of a finalised invoice. Send the invoice instead of an
 * assignment: the invoice codes the journal. A part payment leaves the rest owing, a full one
 * marks the invoice paid, and an overpayment keeps the excess as the customer's credit.
 */
export async function settleInvoiceFromReceipt(
  client: Prosaic,
  entityId: string,
  transactionId: string,
  invoiceId: string,
): Promise<TransactionsReconcileResponse> {
  const params: TransactionsReconcileParams = { invoiceId };
  return client.transactions.reconcile(entityId, transactionId, params);
}

/** Show what is still owed in the invoice's own currency: amounts carry no currency of their own. */
export function describeAmountDue(invoice: InvoicesUpdateResponse['data']): string | null {
  return invoice.amountDue === null ? null : `${invoice.amountDue.toFixed(2)} ${invoice.currency}`;
}

/**
 * Each line's dimension option ids, as the invoice was saved. List an entity's options with
 * `client.dimensions.list(entityId)`; a line carries at most one option per dimension.
 */
export function lineTags(invoice: InvoicesUpdateResponse['data']): string[][] {
  return invoice.lines.map((line) => line.dimensionOptionIds);
}

// The bulk call only queues the work: re-read the invoice to confirm the payment was recorded.
const bulkInvoicePayment: TransactionsReconcileBulkParams = {
  updates: [
    {
      id: '00000000-0000-4000-8000-000000000001',
      invoiceId: '00000000-0000-4000-8000-000000000002',
    },
  ],
};

const draft: InvoicesCreateDraftParams = { taxMode: 'TAX_INCLUSIVE', issueDate: '2026-11-25' };
const edit: InvoicesUpdateParams = { contactId: null, recipientEmails: [], notes: null, lines: [] };
const revert: InvoicesUpdateParams = { status: 'DRAFT' };
const taggedLine = {
  description: 'Rent',
  quantity: '1',
  unitPrice: '100',
  taxRateCode: 'NZ_GST_15_EXP',
};
const taggedDraft: InvoicesCreateDraftParams = {
  taxMode: 'TAX_EXCLUSIVE',
  issueDate: '2026-11-25',
  lines: [{ ...taggedLine, dimensionOptionIds: ['00000000-0000-4000-8000-000000000003'] }],
};
// An update replaces every line. A line sent with its id and no tags keeps its tags, and `[]`
// clears them; on a tagged invoice, a line with neither is refused. Ids change on every save.
const retag: InvoicesUpdateParams = {
  lines: [
    { ...taggedLine, id: '00000000-0000-4000-8000-000000000004' },
    { ...taggedLine, dimensionOptionIds: [] },
  ],
};
// Unmatching payments is never implied: request it explicitly only after reviewing the effect.
const voidAndUnmatch: InvoicesUpdateParams = { status: 'VOIDED', unmatchPayments: true };
// @ts-expect-error Draft creation requires an issue date.
const missingDate: InvoicesCreateDraftParams = { taxMode: 'NO_TAX' };
// @ts-expect-error A posted invoice is settled by payments, not a status-only shortcut.
const invalidStatus: InvoicesUpdateParams = { status: 'PAID' };
void [
  bulkInvoicePayment,
  draft,
  edit,
  revert,
  taggedDraft,
  retag,
  voidAndUnmatch,
  missingDate,
  invalidStatus,
];
