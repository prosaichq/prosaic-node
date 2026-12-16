# Changelog

## 0.1.0-alpha.9 (unreleased)

- Invoice and bill lines return `dimensionOptionIds`, the dimension options each line is tagged with, from `invoices.list()`, `retrieve()`, `create()`, `createDraft()` and `update()`, and from `bills.retrieve()`, `create()`, `update()`, `hold()` and `release()`. Create and update accept `dimensionOptionIds` on each line, at most one option per dimension; list an entity's options with `dimensions.list()`. An update replaces every line: a line sent with its `id` and no tags keeps its tags, `[]` clears them, and on a tagged invoice or bill a line with neither is refused with `400`. Line ids change on every save, so read the document again before editing it. An archived option is refused when newly added.
- Chart template account `taxCode` accepts every Australian tax rate, named as Xero AU names them: `AU_GST_10_CAP` (GST on Capital), `AU_GST_0_INC` (GST Free Income), `AU_GST_0_EXP` (GST Free Expenses) and `AU_GST_0_CAP` (GST Free Capital) join the existing codes in `charts.create()`, `charts.update()`, `charts.createAccount()`, `charts.updateAccount()` and `charts.retrieve()`. `AU_GST_0_EXPORT` is now GST Free Exports only; use `AU_GST_0_INC` or `AU_GST_0_EXP` for other GST-free sales and purchases.
- `charts.updateAccount()` documentation no longer mentions parent-only classification writes, which the API no longer accepts.

## 0.1.0-alpha.8

- Removed `isSystem` from chart account responses, including accounts nested in bank, client, entity and transaction results. Read `systemRole` for the assigned purpose and `isInterEntity` for entity accounts used to post transfers between entities. `entityAccounts.list(entityId, { includeSystem: 'false' })` excludes both groups; the default includes them.

## 0.1.0-alpha.7 (source tag)

- `entityAccounts.create()` requires `reporting` with a `groupKey` and an explicit `categoryKey`. Use `categoryKey: null` when the group allows an account without a category. The request type omits the retired parent-account fields.

## 0.1.0-alpha.6 (source tag)

- Template writes use each account's explicit `systemRole` without an `includeSystemAccounts` option. Template write rows still use `isIncluded`. Use `isExcluded` to inspect entity account exclusions.
- Removed `isIncluded` from linked account types returned by bank-account, entity and client reads. The entity transactions list retains its optional `isIncluded` field for compatibility.
- Removed chart account `parentId` responses and `parentCode` inputs. Send the complete account code and saved reporting assignment. For example, send `code: '200.1'` alone as the code for an independent account. Journal and report-group parent fields retain their existing meaning.

## 0.1.0-alpha.5 (unreleased)

- Removed `globalAccounts.list()` and the `includeHidden` option on `charts.listAccounts()`. Use the saved standard chart for preset accounts, `reportCategories.listForWorkspace()` for reporting choices, and `entityAccounts.list(entityId, { includeExcluded: true })` to see excluded accounts on an entity.

## 0.1.0-alpha.4 (unreleased)

- Regenerated the SDK against the 11 December 2026 API contract. Chart writes use saved reporting in every workspace. Taxonomy discovery returns reporting choices without the rollout flag or legacy account defaults.
- `reports.trialBalance()` uses the saved reporting fields for classification. Replace `groupBy: "subtype"` with `groupBy: "reportGroup"` and read `reportGroup` and `reportCategory` in place of `accountSubtype`.
- Entity and template chart accounts use `type`, `reportGroup`, and `reportCategory` in place of the retired `subtype` field, including accounts nested in bank and transaction results. Omit `subtype` when creating a chart template. General ledger rows expose saved reporting placement in place of `accountSubtype`.
- Account rows in `reports.balanceSheet()` and `reports.profitLoss()` use `accountType` and their report sections. Read the saved group and category from the entity chart when you need the classification for a specific account.
- Invoice reads and writes (`invoices.list()`, `retrieve()`, `create()`, `createDraft()` and `update()`) return `currency`, the ISO 4217 code of the invoice's entity, such as `NZD` or `AUD`. Every amount on the invoice is in this currency.
- Added `workspaceFixedAssetTypes.list()`, `create()` and `del()` for fixed asset types defined once per workspace by account code and copied into entities on their assigned chart templates. `create()` takes `templateIds` and an optional `applyToExistingEntities`, which also copies the type into entities already on those templates and returns the counts as `applied`; entities missing an account code or already holding a matching type are skipped. A malformed body returns `400 INVALID_JSON`, a template outside the workspace `400 INVALID_TEMPLATE_IDS`, a clashing asset account code on the same template `409 DUPLICATE_ASSET_ACCOUNT_CODE`, and a different authenticated workspace than `expectedWorkspaceId` `409 WORKSPACE_MISMATCH`. `del()` stops the type reaching new entities and leaves types already copied untouched. Workspace staff only. Writes are never retried automatically.
- Refreshed the reviewed contract. `fixedAssets.create()`, `journals.create()`, `journals.void()` and `transactions.reconcile()` document `409 ACCOUNTING_PERIOD_LOCKED` for a date inside the entity's locked period. `reports.compareTrialBalance()` documents `503 TRIAL_BALANCE_NOT_READY` while recent journal lines are still reaching the report; retry later. `charts.create()` validation errors list up to 50 indexed `accountIssues` with `totalAccountIssues`. `entities.create()` accepts `accountingLockDate`, `accountingAdminLockDate` and `accountingLockReason`. `reports.depreciationSchedule()` metadata includes the entity's `countryCode`. Bill and invoice operations no longer mention feature flags: `invoices.create()` documents that a `contactId` is needed, because finalising always posts the invoice to accounts receivable.
- `charts.create()` accepts `expectedWorkspaceId` to reject a write in a different workspace and returns the workspace ID and name on success.
- `me.retrieve()` returns the workspace selected for the request as `currentWorkspace`, with its ID, name and country, or `null` if unavailable.
- Added `entityAccounts.previewChanges()` and `entityAccounts.applyChanges()` to review and apply up to 250 entity chart updates, custom creations and template account hides in total, including up to 50 creations. Updates and hides use the current account code. Apply requires the preview token and a caller-supplied `idempotencyKey`, and returns counts and the IDs of created accounts. An identical retry returns the original result.
- `transactions.reconcile()` accepts `invoiceId` in place of `assignment` to record a bank receipt as a payment of a finalised invoice. The invoice codes the journal. A part payment leaves the rest owing, a full payment marks the invoice paid, and an overpayment keeps the excess as the customer's credit. Send `assignment` or `invoiceId`, not both. Both `reconcile()` and `reconcileBulk()` reject an invoice that is unknown, not finalised or in another entity with `400 INVOICE_NOT_RECONCILABLE`, and a payment the invoice cannot take (money out, nothing left owing) with `400 INVOICE_PAYMENT_REJECTED`. Writes are never retried automatically.
- `clients.listBankAccounts()` returns each account's last-synced `balance` (`current`, `available`, `limit` as decimal strings, plus `currency`, `overdrawn` and `asAt`), or `null` when the feed has not reported one.
- `fixedAssets.import()` results for `created` and `exists` rows include the saved asset's values and current `bookValue`, so a register can be checked before `fixedAssets.activate()`.
- `industryCodes.search()` searches New Zealand BIC codes or Australian ANZSIC 2006 classes according to the authenticated workspace's country, and returns `404` when the workspace is not found.
- `entityAccounts.restore()` documents `400` for an account code that is already in use.
- Refreshed the reviewed contract: `bankAccounts.create()` returns `chartAccountCode` and `chartAccountName`; entity reads and writes expose `autoCreateGstReturns` while retaining `areGstReportsAutomated` as a deprecated alias. Confirm automatic GST draft creation with the user before enabling it. Supplier bill descriptions include the existing review transitions.
- Added supplier bill review through `bills.update()`: `{ status: 'IN_REVIEW', reviewerId? }` submits a complete draft for review (or changes the reviewer of one already in review) without posting it, and `{ status: 'DRAFT', reason }` sends a bill in review back to draft with a required reason. Approval accepts drafts and bills in review. Bill reads and list items include `reviewerId`; single-bill reads also include the latest send-back (`sentBackReason`, `sentBackById`, `sentBackAt`), cleared once the bill is resubmitted or approved; and `IN_REVIEW` is a status and list filter value. Writes are never retried automatically.
- Added `entities.update()` for partial settings edits and `entities.del()` to queue entity deletion. `entities.create()` now requires a recognised industry code. Use `nzbn.search()`, `nzbn.retrieve()` or `industryCodes.search()` to find it.
- `clients.create()`, `entities.create()`, `rules.create()` and `scheduledTasks.create()` accept an optional `expectedWorkspaceId`. A different authenticated workspace returns `409 WORKSPACE_MISMATCH` before the create has any effect.
- NZBN search and detail share a limit of 30 lookups per minute per workspace. A rate-limited lookup returns `429` with `Retry-After`.
- Added `bankAccounts.create()` for a numbered bank account that can attach to a matching feed later.
- Added `charts.propose()` to preview Xero account mappings and exceptions. Validated chart template saves can be used immediately. Template reads return the machine tax code as `taxCodeValue` and support version-only summaries and editable update payloads.
- Added `reports.compareTrialBalance()` to compare source balances against a Prosaic report without making changes. It returns exact decimals as strings. Supply the saved Prosaic code for every Xero row in `mapping`, including unchanged codes. Omitted entries appear in `unmappedXero`. Omit the mapping entirely for automatic matching.
- `journals.createBulk()` accepts `includeLines: true` to retrieve the saved posting lines on creation or on an idempotent replay.
- Added `invoices.createDraft()`, `invoices.update()` and `invoices.del()`. Draft creation never finalises or emails. Update accepts content changes or a separate finalise/revert/void action; void only unmatches payments when explicitly requested. Existing `invoices.create()` still creates a finalised invoice. Public invoice reads include the linked `contactId` and `recipientEmails`. Writes retain staff/entity permissions, period locks and payment protections and are never automatically retried.

- Added `bills.hold()` and `bills.release()` for approved supplier bills. Hold accepts an optional nullable reason up to 500 characters; release clears the hold. Neither action changes posting or records a payment, and both retain staff/entity access checks. Accounting locks do not prevent these metadata changes. Writes are never retried automatically.

- Added `bills.list()`, `create()`, `retrieve()`, `update()` and `del()`. Creation saves a draft with one optional uploaded document; approval is a separate `update` with `status: 'APPROVED'`. Bill writes require workspace staff and entity permission, and retain accounting period locks and payment restrictions. List balances preserve decimal strings. Mutations are never retried automatically.
- Added `charts.listXeroReportMappings()` for the approved NZ Xero report-code placements in the authorised workspace. Each entry has a report group and nullable category. Other countries return an empty lookup.
- Added `groupBy: "reportGroup"` to `reports.trialBalance()` and included the saved report group and category on account rows. `groupBy: "subtype"` remains available during deprecation.
- Added `fixedAssets.import()`, which creates up to 100 draft fixed assets in one call and reports on every row. Built for bringing a register over from another system. Each row comes back as `created`, `exists` or `error`: `exists` means an asset already carries that `assetNumber`, returned with its ID instead of an error, so retrying a call that timed out cannot create the asset twice. A row naming an asset type the entity does not have is refused rather than imported without one. Rows are independent, so one refusal does not stop the rest, and the call returns `200` either way — read `results`, not the status. Opening accumulated depreciation posts no journal, because the depreciation it represents is already in the ledger; for the same reason a cost limit and an immediate expense claim are not accepted here. Give `depreciationRate` rather than a fractional `usefulLifeYears`, which must be whole years.
- Added `fixedAssets.activate()`, which activates up to 100 draft fixed assets and is what starts them depreciating. Each is activated independently, so the response lists `activated` and `failed` and a failure does not roll back the rest. No purchase journal posts. An asset needs a type, both dates, a purchase price, a method and exactly one of a rate or a useful life, and every dimension the entity requires.
- Added `fixedAssets.del()`, which permanently deletes a draft fixed asset. Drafts only: an active or disposed asset has posted journals behind it and returns `409`.
- Entity responses carry `conversionDate` and `gstFilingStartDate`, the day the entity's books moved into Prosaic and the first day of its first GST period here. Both are calendar dates in the entity's own timezone, and null when they were never recorded.

## 0.1.0-alpha.3 (source tag)

- Regenerated from the 12 November 2026 API snapshot: 81 operations across 25 resource groups.
- Added `fixedAssets.update()`, which changes a draft fixed asset. Fields you leave out keep their stored values, and `null` clears a field that can be empty. An asset's own depreciation method, rate and useful life override its asset type's defaults. Rate and useful life are exclusive: setting one clears the other, and method `'none'` clears both. An active or disposed asset returns `409`.
- Deliberate breaking API v1 chart-write update in activated workspaces: create accounts with an explicit report group and category choice (null for eligible group-only accounts); account type derives from group. Parent inputs remain supported only in nonactivated workspaces. API URL version `/v1`, package version and workspace capability are separate.
- Added `reportCategories.listForWorkspace()` for discovery before an entity exists. Entity discovery exposes capability across every active workspace. Writes recheck policy and return `CHART_INPUT_CONTRACT_MISMATCH` (409) when the contract changed, or `CHART_INPUT_POLICY_UNAVAILABLE` (503).
- Template reads expose stable IDs, row versions, template version and review state. Reporting and replacement writes require saved preconditions. Metadata-only patches preserve classification. Permanent system-role locks apply to API writes.
- Entity reporting edits include the expected saved pair. Conflict responses require reload and deliberate resubmission; mutations are never retried automatically. Stored subtype values and trial-balance grouping remain compatible.

## 0.1.0-alpha.2

- First npm release, as `prosaic-node`. Install it with `npm install prosaic-node@next`. Earlier archives were named `@prosaic/sdk`; import from `prosaic-node` instead.
- The package includes only the consumer agent skill, `skills/prosaic-sdk`.
- Document correctable system-account errors: `SYSTEM_ACCOUNT_VALIDATION`, `SYSTEM_ACCOUNT_CONFLICT`, and `DELETE_RESTRICTED` return HTTP 400.

- Chart accounts expose nullable `systemRole`. Creation and full replacement retain global account defaults and support `includeSystemAccounts: true` for omitted system accounts. Manual role mappings and custom root account codes are not supported.
- Entity accounts expose nullable `systemRole`. Metadata updates preserve role assignments and account types. Balance-sheet account rows identify calculated earnings through optional `earningsType`.

- Regenerated from the 6 November 2026 API snapshot: 79 operations across 25 resource groups.
- Added `journals.createBulk()`, which records up to 100 journals and 1,000 lines in one transaction: all of them or none. `autoPost` is required and applies to the whole set, and an optional `idempotencyKey` makes a retry safe.
- Added `reportCategories.list(entityId)` for country-specific report groups, category defaults and exact allowed placements. Headings are returned as structure and cannot be assigned.
- Account responses include nullable `reportGroup` and `reportCategory` summaries, including template accounts and accounts nested on bank accounts. Use these fields for reporting; `subtype` remains legacy compatibility data and its existing values are preserved.
- Added `bankAccounts.link()`, which links existing client bank accounts to an entity and returns them with their general ledger account. It only adds links; accounts already on the entity are left as they are.
- Added `files.list()`, which lists an entity's saved files, newest first, optionally narrowed by part of the name.
- Added `bankAccounts` with `importTransactions()`, which imports statement lines into an existing CSV bank account and skips lines it already holds, and `createWithTransactions()`, which creates a CSV bank account and imports into it in one step.
- Imported statement lines accept an optional `bankTransactionId`.
- `transactions.list()` accepts `reconciliationStatus` (`'reconciled'` or `'unreconciled'`) and `view: 'compact'`, a smaller response shaped for coding transactions.
- New response fields: entity GST registration, GST period and basis, financial year start month and currency; bank account `sourceType`; invoice `amountDue`; workspace `subscriptionState` on `me.retrieve()`; and the trial balance's reporting `timezone`.
- `transactions.reconcileBulk()` accepts `creditHolding`, `fixedAssetDisposal`, `fixedAssetPurchase` and `billAllocations` on an update, and `transactions.reverse()` documents its `409` conflict response.
- Profit and loss `segmentColumns` may omit `dimensionId` and `dimensionName`.
- Added `contacts` with `list`, `create`, `retrieve`, `update`, `del`, `archive` and `restore`.
- `rules.list()` now follows the paginated rules endpoint, so automatic iteration reads every page.
- Updated request and response types for clients, rules, invoices and fixed assets to match the current API.
- Invoices carry `bankAccountName`, the payee name printed with the invoice's bank details. Responses return it (null while a draft uses the default name). `invoices.create()` accepts it; omit it or send null to use the default, which is the account holder name the bank reports, then the entity name, then the bank's account name.
- `invoices.create()` no longer takes `invoiceTemplateId`, which the API stopped accepting.
- `transactions.list()` accepts `includePreConversion: 'true'`. The API now hides transactions dated before an entity's conversion date by default, and moves an earlier `dateFrom` up to it; the flag returns them.

## 0.1.0-alpha.1 (not published to npm)

- Typed resource methods for the 66 public API v1 operations in the 7 September 2026 snapshot, with a reproducible contract. See README.md for known compatibility gaps with newer server versions.
- API-key and OAuth bearer access, workspace selection, S256 PKCE, callback validation, refresh rotation, and token revocation.
- Pagination, multipart uploads, typed errors, response metadata, cancellation and bounded safe-read retries.
- ESM/CommonJS packaging, local testing guidance, and consumer/maintainer agent skills.
- Public source at prosaichq/prosaic-node, archive installation instructions, and a shareable quickstart. npm publication remains pending.
