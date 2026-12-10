export interface paths {
    "/api/public/v1/charts/{chartId}/accounts/{accountId}/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete a single account from a chart of accounts template
         * @description Removes one account from a chart of accounts template without resending the full account list.
         *     The removal propagates to every entity using the template. Accounts that have journal entries,
         *     child accounts, or are system accounts cannot be removed. `accountId` is the TemplateAccount ID
         *     from `GET /charts/{chartId}`.
         *     Requires bearer authentication.
         */
        post: operations["charts.deleteAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/charts/{chartId}/accounts/{accountId}/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update a single account in a chart of accounts template
         * @description Discover the current workspace contract at GET /api/public/v1/report-categories before writing. In activated workspaces, included accounts need groupKey and an explicit categoryKey (null is valid for eligible group-only accounts); type derives from the group. Parent-only and mixed classification writes are rejected. Nonactivated workspaces retain parent inputs and reject reporting inputs. Metadata-only updates preserve saved reporting. Validated reporting writes are accepted under the authenticated user. Reporting edits require saved template and row versions; reload after 409.
         *     Updates one account in a chart of accounts template without resending the full account list.
         *     Supports `name`, `description`, `taxCode`, `mappedCode` and `code` (rename, kept under the same
         *     parent). A code rename cascades non-destructively to every entity account derived from this
         *     template account (balances and customizations are preserved). Metadata changes follow existing propagation policy for entities
         *     using the template. Omitted fields preserve their existing values; send `description: null` to
         *     clear the description. `accountId` is the TemplateAccount ID from `GET /charts/{chartId}`.
         *     Reporting changes to the template leave existing entity reporting assignments intact. Requires bearer authentication.
         */
        post: operations["charts.updateAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/charts/{chartId}/accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add a single account to a chart of accounts template
         * @description Discover the current workspace contract at GET /api/public/v1/report-categories before writing. In activated workspaces, included accounts need groupKey and an explicit categoryKey (null is valid for eligible group-only accounts); type derives from the group. Parent-only and mixed classification writes are rejected. Nonactivated workspaces retain parent inputs and reject reporting inputs. Metadata-only updates preserve saved reporting. Validated reporting writes are accepted under the authenticated user. Reporting edits require saved template and row versions; reload after 409.
         *     Adds one account to a chart of accounts template without resending the full account list. To
         *     add a legacy top-level account in a nonactivated workspace, provide its global account `code`; to add a legacy child
         *     account, provide `code`, `name`, and `parentCode` (the child code must be `{parentCode}.{digits}`).
         *     Activated additions are provisioned to linked charts under the same rules as an editor save. Requires bearer authentication.
         */
        post: operations["charts.createAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/charts/{chartId}/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete a chart of accounts template
         * @description Deletes a chart of accounts template. Cannot delete templates with assigned entities. Requires API key authentication.
         */
        post: operations["charts.del"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/charts/{chartId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get chart of accounts template accounts
         * @description Returns paginated accounts from a chart-of-accounts **template** (the read-only blueprint entities are provisioned from). When `includeHidden=true`, also returns global accounts not in the template with `isIncluded=false`. Requires API key authentication.
         *
         *     Each included account also exposes its nullable confirmed systemRole and saved reportGroup/reportCategory summaries. subtype remains the legacy compatibility value, independent of report placement. Hidden global suggestions have systemRole=null and no saved report assignment.
         *
         *     **Important**: The `id` values returned by this endpoint are *template account* IDs (`TemplateAccount.id`). They are **not** the IDs of an entity's actual GL accounts — do not use them to post journals or look up reconciliation activity.
         *
         *     To fetch the chart of accounts for a specific entity (including bank-account-linked accounts and any custom accounts), use `GET /api/public/v1/entities/{entityId}/charts`. The bank-account-to-GL linkage is also embedded on each entity's bank account at `bankAccounts[].entityAccount` in the `GET /api/public/v1/entities` response.
         *
         *     `taxCode` retains the display name (for example `"No GST"`). `taxCodeValue` is the stored machine code, or null when unset. Send the machine code as `taxCode` in writes.
         */
        get: operations["charts.listAccounts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/charts/{chartId}/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update a chart of accounts template
         * @description Discover the current workspace contract at GET /api/public/v1/report-categories before writing. In activated workspaces, included accounts need groupKey and an explicit categoryKey (null is valid for eligible group-only accounts); type derives from the group. Parent-only and mixed classification writes are rejected. Nonactivated workspaces retain parent inputs and reject reporting inputs. Metadata-only updates preserve saved reporting. Validated reporting writes are accepted under the authenticated user. Reporting edits require saved template and row versions; reload after 409.
         *     Updates a chart of accounts template. When `accounts` is provided it fully replaces the
         *     template's account list (delegates to updateAccountTemplateAccounts and propagates to all
         *     entities). When `accounts` is omitted, only the provided template metadata (`name`,
         *     `description`) is updated and accounts are left untouched. Omit a metadata field to preserve
         *     its existing value, or send `description: null` to clear the description. A full replacement
         *     list in a nonactivated workspace must still contain every
         *     system account (`GET /api/public/v1/global-accounts`, `isSystem: true`) with
         *     `isIncluded: true` — otherwise the request fails with `SYSTEM_ACCOUNT_VALIDATION` listing
         *     all missing accounts. Set `includeSystemAccounts: true` to carry over any omitted system
         *     accounts automatically. For surgical single-account changes use the
         *     `/charts/{chartId}/accounts` endpoints instead. Requires API key authentication.
         *
         *     **Tax codes**: Send `taxCodeValue` from `GET /api/public/v1/charts/{chartId}` as `taxCode`
         *     when writing. Activated replacements require a machine code for each included row.
         *
         *     **Legacy field preserve/clear semantics**: For each account, omitting a field (`description`, `taxCode`,
         *     `mappedCode`) preserves its existing value, while an explicit null clears it (taxCode clears to
         *     `NZ_GST_0_NONE`).
         */
        post: operations["charts.update"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/charts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List all chart of accounts templates
         * @description Returns all chart of accounts templates in the workspace. Requires API key authentication.
         */
        get: operations["charts.list"];
        put?: never;
        /**
         * Create a chart of accounts template
         * @description Discover the current workspace contract at GET /api/public/v1/report-categories before writing. In activated workspaces, included accounts need groupKey and an explicit categoryKey (null is valid for eligible group-only accounts); type derives from the group. Parent-only and mixed classification writes are rejected. Nonactivated workspaces retain parent inputs and reject reporting inputs. Metadata-only updates preserve saved reporting. Validated reporting writes are accepted under the authenticated user. Reporting edits require saved template and row versions; reload after 409.
         *     In nonactivated workspaces, creates a chart from global definitions. Every system global
         *     account (see `GET /api/public/v1/global-accounts`, `isSystem: true`) must be present
         *     in `accounts` with `isIncluded: true` — otherwise the request fails with
         *     `SYSTEM_ACCOUNT_VALIDATION` listing all missing accounts. Set
         *     `includeSystemAccounts: true` to have any omitted system accounts added
         *     automatically from their global definitions. Requires API key authentication.
         *
         *     **Tax codes**: Send a machine code for the workspace country, such as `NZ_GST_15_INC`.
         *     Activated workspaces require a code on each included row. Legacy inputs may omit `taxCode`.
         *
         *     **Description defaults**: `description` is optional per account; omitting it (or null) leaves
         *     the account description empty.
         */
        post: operations["charts.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/clients/{clientId}/bank-accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List client's bank accounts
         * @description Returns all bank accounts belonging to the specified client.
         *
         *     Access control:
         *     - Authenticated user must be the client themselves, OR
         *     - Authenticated user must be in the same workspace as the client (accountant/advisor)
         */
        get: operations["clients.listBankAccounts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/clients/{clientId}/onboarding": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** clients.createOnboardingLink */
        post: operations["clients.createOnboardingLink"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/clients/{clientId}/transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List client's bank transactions
         * @description Returns paginated bank transactions for the specified client.
         *
         *     Access control:
         *     - Authenticated user must be the client themselves, OR
         *     - Authenticated user must be in the same workspace as the client (accountant/advisor)
         *
         *     Supports filtering by:
         *     - Bank account IDs (comma-separated)
         *     - Date range (dateFrom, dateTo)
         *     - Reconciliation status (reconciled | unreconciled)
         */
        get: operations["clients.listTransactions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/clients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List clients
         * @description Returns client users (`client` and `standard_user` roles) in the workspace tied to the token.
         *     Callers authenticated as client or standard_user only ever receive their own client record,
         *     even within a shared workspace. Accountant-style roles receive the full list (subject to filters).
         */
        get: operations["clients.list"];
        put?: never;
        /**
         * Create a client
         * @description Creates a new client in the workspace associated with the API key. If a client with the same email already exists, returns the existing client.
         */
        post: operations["clients.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List contacts
         * @description Returns non-deleted contacts from entities visible in the active workspace.
         */
        get: operations["contacts.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bank-accounts/{bankAccountId}/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import transactions into a CSV bank account
         * @description Adds transactions to one of the entity's CSV bank accounts — the kind
         *     fed by imported files (`sourceType: csv` on the bank account). Bank
         *     feeds (`akahu`, `siss`) can't take imported transactions; create a
         *     separate CSV account with `POST /entities/{entityId}/bank-accounts/import`
         *     instead.
         *
         *     Rows the account already holds (same date, amount and description)
         *     are skipped, so importing an overlapping statement is safe. Amounts
         *     are from the account holder's side: money in positive, money out
         *     negative. Zero amounts are rejected.
         */
        post: operations["bankAccounts.importTransactions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bank-accounts/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create an unconnected bank account for an entity
         * @description Supply a clientId for a client of this entity and a complete New Zealand
         *     accountNumber to create an unconnected bank account and a linked chart
         *     account. Use chartAccountCode as entityAccountCode
         *     on journal lines. A later Akahu connection by the same client can attach to
         *     this account when the full bank account number has a unique eligible
         *     match. Confirm the mapped code before submitting it.
         */
        post: operations["bankAccounts.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bank-accounts/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a CSV bank account and import transactions into it
         * @description Creates a CSV bank account for the entity — one fed by imported files —
         *     with its account in the entity's chart so its lines can be reconciled,
         *     then imports the transactions into it. All or nothing.
         *
         *     Use this when the entity has no account for the statement, or when its
         *     matching account is a bank feed, which can't take imported
         *     transactions. The new account sits beside the feed account, so both
         *     will need reconciling; prefer importing into an existing CSV account
         *     with `POST /entities/{entityId}/bank-accounts/{bankAccountId}/import`.
         *
         *     The account belongs to the caller. Amounts are from the account
         *     holder's side: money in positive, money out negative; never 0.
         */
        post: operations["bankAccounts.createWithTransactions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bank-accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Link bank accounts to an entity
         * @description Links existing bank accounts to the entity, creating each one's general
         *     ledger account in the entity's chart of accounts. Linking only ever adds:
         *     accounts already on the entity are left as they are, and no account is
         *     unlinked.
         *
         *     Each account must belong to a client of the entity — find them with
         *     `GET /api/public/v1/clients/{clientId}/bank-accounts` — and must not be
         *     linked to a different entity.
         */
        post: operations["bankAccounts.link"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bills/{billId}/hold": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Put a supplier bill on hold
         * @description Hold an approved bill without changing its posting or payments. Holding an already held bill updates its reason. Requires workspace staff and entity edit permission. A hold does not prevent recording or matching an actual external payment. No journal is posted or reversed, so accounting period locks do not prevent holding a bill.
         */
        post: operations["bills.hold"];
        /**
         * Release a supplier bill from hold
         * @description Clear hold metadata on an approved bill; an already released approved bill remains released. Does not approve, pay, unapprove or change the journal. Requires workspace staff and entity edit permission. No request body. Accounting period locks do not prevent releasing a hold.
         */
        delete: operations["bills.release"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bills/{billId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Retrieve a supplier bill and its lines
         * @description Requires workspace staff and entity view permission. Bills outside the URL entity return 404. Monetary outputs are numeric; dates serialize as ISO strings. Use the list endpoint for current payment balances and display status.
         */
        get: operations["bills.retrieve"];
        put?: never;
        post?: never;
        /**
         * Delete a draft supplier bill
         * @description Only drafts can be deleted. Requires workspace staff and entity edit permission.
         */
        delete: operations["bills.del"];
        options?: never;
        head?: never;
        /**
         * Edit a draft bill or change its status
         * @description Send draft fields or one status change with its action-specific fields.
         *     IN_REVIEW submits a complete draft for review or changes its reviewer.
         *     Supply reviewerId for a specific reviewer, or omit it to leave the bill
         *     unassigned. DRAFT sends a bill in review back with a required reason,
         *     or unapproves a posted bill. APPROVED posts a draft or a bill in review.
         *     VOIDED voids an approved bill.
         *
         *     Existing period locks and live-payment restrictions apply. Omitted
         *     draft fields stay unchanged. Null clears nullable fields, and lines
         *     replaces all lines. Requires workspace staff and entity edit
         *     permission. Invalid JSON or mixed status and draft fields returns 400.
         */
        patch: operations["bills.update"];
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/bills": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List supplier bills for an entity
         * @description Requires workspace staff access and entity view permission. Returns current payment balances and display statuses. Date filters are inclusive calendar days.
         */
        get: operations["bills.list"];
        put?: never;
        /**
         * Create a draft supplier bill
         * @description Creates DRAFT only. Upload one document using files.upload and pass its fileId. The document must belong to this entity. Approve separately with PATCH status APPROVED. Requires workspace staff and entity create permission. Amount inputs are finite decimal strings; dates are calendar days. Empty drafts are permitted.
         */
        post: operations["bills.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/change-sets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Submit a change-set (proposed financial writes) for an entity
         * @description Records an agent-proposed set of write operations (`journal.post` and/or `reconcile`) as a PENDING change-set. Idempotent on the content hash — re-submitting identical content returns the existing change-set. The set is NOT committed here; an admin approves it (L1) before it hits the ledger. The read-only box token is permitted on this single write path and remains pinned to its entity.
         */
        post: operations["changeSets.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts/{accountId}/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete or hide an entity account
         * @description Deletes a custom child account or hides a template-based child account by creating an exclusion. Requires entity delete permission. Parent accounts cannot be deleted. Accounts assigned a system role or linked to bank accounts, fixed assets or inter-entity transfers cannot be deleted.
         */
        post: operations["entityAccounts.del"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts/{accountId}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reset an entity account to template defaults
         * @description Resets all customized fields on a template-based entity account back to the template values and clears customization flags. No request body required.
         */
        post: operations["entityAccounts.reset"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts/{accountId}/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update an entity account
         * @description Discover GET /api/public/v1/entities/{entityId}/report-categories before a write. In activated scope, create with reporting.groupKey and explicit reporting.categoryKey (null for eligible group-only accounts); omit legacy parent references. Metadata-only patches preserve reporting. Reporting updates require reporting.expected with the saved pair (or null for an unassigned account). All active workspaces must allow the write. Type derives from group. A contract mismatch or stale pair returns 409; reload and rediscover without automatically retrying a mutation. Stored subtype output remains a compatibility value.
         */
        post: operations["entityAccounts.update"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts/bulk/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Preview a batch of entity chart changes
         * @description Resolve updates and removals using current Prosaic account codes on this entity.
         *     Returns before and after values and a proof required by bulk apply. No changes
         *     are saved. Requires entity edit permission and create permission if the batch
         *     creates accounts. The preview token is valid for 30 minutes.
         *     Each batch accepts up to 250 changes in total, including up to 50 creations.
         */
        post: operations["entityAccounts.previewChanges"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts/bulk": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Apply a reviewed batch of entity chart changes
         * @description Submit the changes reviewed with the preview endpoint and its preview token.
         *     All changes are applied in one transaction. Requires entity edit permission
         *     for every batch, create permission for creations, and delete permission
         *     for removals. For the same idempotency key and changes, successful retries
         *     return the original result, even if the preview expired. A key already
         *     used for different changes is refused.
         *     Each batch accepts up to 250 changes in total, including up to 50 creations.
         */
        post: operations["entityAccounts.applyChanges"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts/excluded/{templateAccountId}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Restore a hidden/excluded template account
         * @description Restores an excluded template account by removing the exclusion and recreating the entity account from the template. No request body required.
         */
        post: operations["entityAccounts.restore"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/charts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List chart of accounts for an entity
         * @description Returns chart account codes configured for the specified entity. Supports filtering by system accounts and excluded accounts. Requires API key authentication and entity access. reportGroup and reportCategory expose the saved reporting classification; subtype remains the legacy compatibility value and may differ from current report placement. Null category with a saved group is valid.
         */
        get: operations["entityAccounts.list"];
        put?: never;
        /**
         * Create a child account in the chart of accounts
         * @description Discover GET /api/public/v1/entities/{entityId}/report-categories before a write. In activated scope, create with reporting.groupKey and explicit reporting.categoryKey (null for eligible group-only accounts); omit legacy parent references. Metadata-only patches preserve reporting. Reporting updates require reporting.expected with the saved pair (or null for an unassigned account). All active workspaces must allow the write. Type derives from group. A contract mismatch or stale pair returns 409; reload and rediscover without automatically retrying a mutation. Stored subtype output remains a compatibility value.
         */
        post: operations["entityAccounts.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/contacts/{contactId}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Archive a contact
         * @description Archives an active contact, optionally archiving a business's people with it.
         */
        post: operations["contacts.archive"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/contacts/{contactId}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Restore a contact
         * @description Restores an archived contact and optionally the people archived with the same business operation.
         */
        post: operations["contacts.restore"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/contacts/{contactId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a contact
         * @description Returns one active or archived contact belonging to the path entity.
         */
        get: operations["contacts.retrieve"];
        put?: never;
        post?: never;
        /**
         * Delete a contact
         * @description Soft-deletes an active contact that has no invoice history.
         */
        delete: operations["contacts.del"];
        options?: never;
        head?: never;
        /**
         * Update a contact
         * @description Updates only the supplied mutable fields on an active contact. Omitted fields, including nested email labels and person invoice preferences, are unchanged; send null to clear an email label. Type and entity cannot be changed.
         */
        patch: operations["contacts.update"];
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a contact
         * @description Creates a contact in the path entity and returns its public representation.
         */
        post: operations["contacts.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/dimensions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List dimensions
         * @description Returns the entity's active dimensions (tracking categories such as Property or
         *     Department) with their active options. Use each option's `id` as a value in
         *     `dimensionOptionIds` when creating journals
         *     (`POST /api/public/v1/entities/{entityId}/journals`) or reconciling transactions
         *     (`POST /api/public/v1/entities/{entityId}/transactions/{transactionId}/reconcile`).
         *
         *     Archived dimensions and archived options are excluded. Requires API key
         *     authentication and entity access.
         */
        get: operations["dimensions.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List files
         * @description Returns the entity's files, newest first: those filed under it or attached to it,
         *     excluding deleted files. Use a file's `id` in `fileIds` when creating a journal
         *     (`POST /api/public/v1/entities/{entityId}/journals`) or attaching files to one.
         *     Requires API key authentication and entity access.
         */
        get: operations["files.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/files/upload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Upload a file
         * @description Uploads a file for an entity. Files must be validated against size (20MB) and type restrictions. Returns a fileId that can be used when creating or attaching to journals. Requires API key authentication and entity access.
         */
        post: operations["files.upload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/fixed-asset-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List fixed asset types (categories) for an entity
         * @description Returns all fixed asset types (categories) configured for the specified entity.
         *     Asset types define default depreciation settings and account mappings.
         *     Includes mappedCode on accounts to support external system integrations (e.g., Xero).
         */
        get: operations["fixedAssetTypes.list"];
        put?: never;
        /**
         * Create a new fixed asset type (category)
         * @description Creates a new fixed asset type for the specified entity.
         *     Asset types define default depreciation settings and account mappings for fixed assets.
         */
        post: operations["fixedAssetTypes.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/fixed-assets/{assetId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a single fixed asset by ID
         * @description Returns a single fixed asset by its ID for the specified entity.
         *     Includes asset details, depreciation information, and current book value.
         */
        get: operations["fixedAssets.retrieve"];
        put?: never;
        post?: never;
        /**
         * Delete a draft fixed asset
         * @description Permanently delete a draft fixed asset. Drafts only: an active or
         *     disposed asset has posted journals behind it and is refused with a 409.
         *     Dispose of those instead.
         *
         *     This is how a register imported with the wrong values is cleared before
         *     importing it again.
         */
        delete: operations["fixedAssets.del"];
        options?: never;
        head?: never;
        /**
         * Update a draft fixed asset
         * @description Updates only the supplied fields on a draft fixed asset. Omitted fields keep
         *     their stored values; send null to clear a nullable field. The asset's own
         *     depreciation method, rate and useful life override its asset type's defaults.
         *     Rate and useful life are exclusive: setting one clears the other, and
         *     method "none" clears both. Active and disposed assets cannot be edited here.
         *
         *     `immediateExpensePercentage` claims part of the cost as an expense when the
         *     asset is activated. Use it for New Zealand's Investment Boost (send 20) and
         *     Australia's instant asset write-off (send 100); the claim journal is named
         *     for the entity's country. Any value from 0 to 100 is accepted, and whether
         *     the entity is eligible is left to you.
         */
        patch: operations["fixedAssets.update"];
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/fixed-assets/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Activate draft fixed assets
         * @description Activate one or many draft fixed assets, which is what starts them
         *     depreciating. Each asset is activated independently, so the response
         *     lists what succeeded and what did not; a failure does not roll back the
         *     assets that worked.
         *
         *     An asset must have a type, both dates, a purchase price, a depreciation
         *     method and exactly one of a rate or a useful life before it can be
         *     activated, and any dimension the entity requires must be set on it.
         *
         *     No purchase journal is posted. A converted asset's purchase is already
         *     in the ledger, as is the depreciation its opening accumulated
         *     depreciation represents, so activation posts nothing for either.
         */
        post: operations["fixedAssets.activate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/fixed-assets/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import a fixed asset register
         * @description Create many draft fixed assets in one call, reporting on every row.
         *     Built for a conversion from another system.
         *
         *     Rows are processed independently, so one bad row does not stop the rest.
         *     Each row comes back as `created`, `exists` or `error`, with the field at
         *     fault named on anything refused.
         *     A row whose `assetNumber` is already on the entity is reported as
         *     `exists` with that asset's ID, so retrying a call that timed out cannot
         *     create an asset twice. Both `created` and `exists` return the saved
         *     asset's values and current book value as reported by the fixed asset list.
         *
         *     Assets are created as drafts and the import posts no journal. Verify
         *     the saved values before calling `POST /fixed-assets/activate`.
         *     Correct a draft with `PATCH /fixed-assets/{assetId}` or remove it with
         *     `DELETE /fixed-assets/{assetId}`.
         *
         *     Opening accumulated depreciation never posts a journal — the
         *     depreciation it represents is already in the ledger. For the same
         *     reason a cost limit and `immediateExpensePercentage` (Investment
         *     Boost in New Zealand, the instant asset write-off in Australia) are
         *     not accepted here: the claim is already inside the opening
         *     accumulated depreciation, and claiming it again would double-book it.
         */
        post: operations["fixedAssets.import"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/fixed-assets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List fixed assets for an entity
         * @description Returns paginated fixed assets for the specified entity.
         *     Includes asset details, depreciation information, and current book values.
         */
        get: operations["fixedAssets.list"];
        put?: never;
        /**
         * Create a new fixed asset
         * @description Creates a new fixed asset for the specified entity.
         *     Can create the asset as either a draft or immediately as active.
         *     When creating as active, all required fields must be provided and pass validation.
         *
         *     `immediateExpensePercentage` claims part of the cost as an expense when the
         *     asset is activated. Use it for New Zealand's Investment Boost (send 20) and
         *     Australia's instant asset write-off (send 100); the claim journal is named
         *     for the entity's country. Any value from 0 to 100 is accepted, and whether
         *     the entity is eligible is left to you.
         */
        post: operations["fixedAssets.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/general-ledger/account": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get general ledger grouped by account
         * @description Returns journal entries grouped by account with running balances and period totals. Supports various period presets and custom date ranges.
         */
        get: operations["generalLedger.byAccount"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/general-ledger/transaction": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get general ledger as flat entry list
         * @description Returns a flat list of journal entries with embedded account metadata. Entries are ordered by date, createdAt, and id for deterministic results.
         */
        get: operations["generalLedger.byTransaction"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/gst-returns/{gstReturnId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a single GST return with its IRD box amounts
         * @description Returns one GST return, including the IRD return boxes 5 to 15.
         *
         *     **Where the numbers come from depends on the return's status**, and `amountsSource`
         *     says which. A `draft` return has no persisted totals, so the boxes are calculated
         *     live from posted journal lines and will move as coding changes — `amountsSource` is
         *     `calculated`. Every other status reads the snapshot taken at finalisation, which is
         *     what was, or will be, filed with IRD — `amountsSource` is `finalised`.
         *
         *     **Period and due dates are New Zealand calendar days** (`YYYY-MM-DD`), not UTC instants.
         *
         *     IRD submission keys, raw IRD response payloads and amendment original values are
         *     internal and are never returned.
         */
        get: operations["gstReturns.retrieve"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/gst-returns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List GST returns for an entity
         * @description Returns paginated GST returns for the specified entity, newest period first.
         *
         *     Each row carries the return's lifecycle status, its period, its filing due date,
         *     its net GST position (IRD Box 15) and a count of bank transactions in the period
         *     that are not yet reconciled.
         *
         *     **Box 15 is only present once the return has been calculated.** A draft that has
         *     never been finalised reports `netGstPosition: null`. Use the detail endpoint to get
         *     live, calculated box amounts for a draft.
         *
         *     **Period and due dates are New Zealand calendar days** (`YYYY-MM-DD`), not UTC
         *     instants. A GST period runs from the first moment of `dateFrom` to the last moment
         *     of `dateTo`, both in NZ time.
         *
         *     By default, draft returns whose period has not started yet are hidden, matching
         *     what the Prosaic UI shows. Pass `includeFutureDrafts=true` to see them.
         */
        get: operations["gstReturns.listForEntity"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/invoices/{invoiceId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get an invoice by ID for an entity */
        get: operations["invoices.retrieve"];
        put?: never;
        post?: never;
        /**
         * Delete a draft invoice
         * @description Only drafts can be deleted. Requires workspace staff and entity edit permission. Uses the app's existing PDF/file retention rules; does not void an issued invoice or unmatch payments.
         */
        delete: operations["invoices.del"];
        options?: never;
        head?: never;
        /**
         * Edit invoice content or perform one explicit lifecycle action
         * @description Send partial content fields OR status alone with its action-specific options. FINALISED finalises a draft without emailing it; optional invoiceNumber confirms the number shown to the caller. DRAFT reverts a finalised invoice without applied payments or credit; VOIDED voids an issued invoice. Voiding never unmatches payments unless unmatchPayments is explicitly true. PAID and SENT shortcuts are unsupported. Staff may edit issued/paid invoices subject to existing posting, payment, numbering and period-lock safeguards. Omitted fields stay unchanged; null clears nullable fields; lines replaces all lines. Requires staff and entity edit permission.
         */
        patch: operations["invoices.update"];
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/invoices/drafts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create an invoice draft without finalising or sending it
         * @description Requires workspace staff and entity create permission. Tax mode and issue date are required; recipient, lines and line accounts may be incomplete until finalisation. Decimal inputs are finite strings; dates are calendar days. No journal or canonical PDF is created. Existing POST /invoices still creates a finalised invoice. Draft fields match the existing invoice create contract, without template selection or status.
         */
        post: operations["invoices.createDraft"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/invoices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a finalised invoice
         * @description Creates a complete, finalised invoice for the specified entity. The
         *     entity is taken from the URL; `status` cannot be supplied. Finalised
         *     invoices are not automatically delivered to the recipient.
         *
         *     Finalising posts the invoice to accounts receivable, which needs a
         *     `contactId`. Without one the request is refused with 409
         *     `INVOICE_NOT_EDITABLE` and nothing is created.
         */
        post: operations["invoices.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/journals/{journalId}/attachments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Attach files to an existing journal
         * @description Attaches one or more previously uploaded files to a journal. Files must already be uploaded to the entity via the file upload endpoint. Requires API key authentication and entity access.
         */
        post: operations["journals.attachFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/journals/{journalId}/void": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Void a journal
         * @description Voids a posted journal for the specified entity. Only posted journals can be voided. Requires API key authentication and entity access.
         */
        patch: operations["journals.void"];
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/journals/bulk": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create several manual journals at once
         * @description Creates up to 100 manual journals, with at most 1,000 lines between them, in one transaction:
         *     either every journal is recorded or none is. Each journal takes the same fields as
         *     `POST /api/public/v1/entities/{entityId}/journals`, including dimensions and `fileIds`.
         *
         *     `autoPost` is required and applies to the whole set. `true` posts every journal to the ledger,
         *     and `false` saves every journal as a draft.
         *
         *     ## Retrying safely
         *
         *     Send an `idempotencyKey` to make a retry safe. A repeat of the same request with the same key
         *     returns the journals it created, with `replayed: true` and status 200, and records nothing new.
         *     A replay shows each journal's current status, which may have changed since it was created.
         *     The same key with different journals is refused with a 409. Without a key, a retry after a
         *     timeout can record the whole set twice.
         *
         *     ## Fixing a rejected set
         *
         *     A 422 lists problems by each journal's position in `journals`, counting from 0. Nothing was
         *     recorded, so fix them and send the whole set again.
         */
        post: operations["journals.createBulk"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/journals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List manual journals
         * @description Returns paginated manual journals for the specified entity with optional date range filtering. Requires API key authentication and entity access. Only returns journals of type MANUAL (excludes automatic and reversal journals).
         */
        get: operations["journals.list"];
        put?: never;
        /**
         * Create a manual journal
         * @description Creates a new manual journal in either draft or posted status. By default, journals are automatically posted (status=POSTED).
         *     Set `autoPost: false` to create in draft status (status=DRAFT), which allows for review before posting.
         *
         *     The journal must have balanced debits and credits. Lines are validated against the entity's chart of accounts and tax rates.
         *     Requires API key authentication and entity access.
         *
         *     ## Prerequisites — Finding Tax Codes and Account Codes
         *
         *     Before creating a journal, you need two pieces of information:
         *
         *     - **Account codes**: Retrieve the entity's chart of accounts via `GET /api/public/v1/entities/{entityId}/charts`. Use the account `code` field (e.g., "2030") as the `entityAccountCode` in journal lines.
         *     - **Tax rate IDs**: Retrieve the entity's tax rates via `GET /api/public/v1/entities` (filter by `entityId`). Use the `taxRates[].id` field as the `taxRateId` in journal lines. Common tax codes include GST15, EXEMPT, and ZERO.
         *
         *     ## Dimensions (optional)
         *
         *     Lines can be tagged with dimensions (tracking categories such as Property or Department) by passing
         *     `dimensionOptionIds` on each line — an array of dimension option UUIDs, at most one option per
         *     dimension. Retrieve the entity's dimensions and option ids via
         *     `GET /api/public/v1/entities/{entityId}/dimensions`. Options must belong to the entity;
         *     unknown option ids or two options from the same dimension are rejected with a 400. Tagged lines
         *     drive the dimension filter and "Segment by" columns on financial reports.
         */
        post: operations["journals.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/ledger": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get ledger entries
         * @deprecated
         * @description **Deprecated.** This was the original general ledger endpoint and has been replaced by the general ledger report endpoints. New integrations should use `GET /api/public/v1/entities/{entityId}/general-ledger/transaction` (flat entry list) or `GET /api/public/v1/entities/{entityId}/general-ledger/account` (grouped by account) instead. Returns paginated journal lines (ledger entries) for an entity with optional date range and account filtering. Only includes posted journals, excluding reversal entries.
         */
        get: operations["ledger.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/report-categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List report groups and categories for an entity
         * @description Returns the complete stored taxonomy for the authorised entity's country. Parent IDs and sort order describe the group tree. Headings are structure only; isAssignable=false prevents their selection. An ordinary group may allow a null category, but bank and asset-account functions can still require one. Category placements are exact, not inherited.
         *     Examples: Operating expenses (exp.operating) is assignable with no category; Retained earnings (equ.retainedearnings) also permits a null category. Expenses (exp) is a heading and cannot be assigned. This endpoint does not change accounts. No country parameter or pagination is required.
         */
        get: operations["reportCategories.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/reports/balance-sheet": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get balance sheet report
         * @description Returns a balance sheet report for the specified entity.
         */
        get: operations["reports.balanceSheet"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/reports/current-accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get current accounts report
         * @description Returns a current accounts report for the specified entity.
         */
        get: operations["reports.currentAccounts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/reports/depreciation-schedule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get depreciation schedule report
         * @description Returns a depreciation schedule report for the specified entity.
         */
        get: operations["reports.depreciationSchedule"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/reports/profit-loss": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get profit & loss report
         * @description Returns a profit & loss report for the specified entity.
         */
        get: operations["reports.profitLoss"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Queue entity deletion
         * @description Requests background deletion of the entity and its accounting data.
         */
        delete: operations["entities.del"];
        options?: never;
        head?: never;
        /**
         * Update entity settings
         * @description Changes only the supplied settings. Changing the conversion date adjusts the start of bank activity shown in Prosaic. When setting up GST, recommend setting autoCreateGstReturns to true if registration, number, filing period and filing start date are set. Ask the user to confirm before enabling automatic draft creation. The API accepts areGstReportsAutomated as a deprecated alias.
         */
        patch: operations["entities.update"];
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/transactions/{transactionId}/reconcile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reconcile a bank transaction
         * @description Reconciles a single bank transaction by creating journal entries with automatic tax calculations.
         *
         *     ## Tax Handling
         *
         *     The system supports three tax modes:
         *
         *     ### NO_TAX
         *     - No tax calculations are performed
         *     - Assignment amounts are used as-is in journal entries
         *     - Use for transfers between accounts or tax-exempt transactions
         *
         *     ### TAX_INCLUSIVE (Default for NZ)
         *     - Assignment amounts **include** tax
         *     - System automatically splits the amount into base and tax components
         *     - **Formula**: `baseAmount = amount / (1 + rate)`, `taxAmount = amount - baseAmount`
         *     - **Example**: $115 with GST 15% → $100 base + $15 GST
         *     - Common for expenses where you know the total paid (including GST)
         *
         *     ### TAX_EXCLUSIVE
         *     - Assignment amounts **exclude** tax
         *     - System adds tax on top of the specified amount
         *     - **Formula**: `taxAmount = amount × rate`, `totalAmount = amount + taxAmount`
         *     - **Example**: $1000 with GST 15% → $1000 base + $150 GST = $1150 total
         *     - Common for income where you invoice a base amount plus GST
         *
         *     ## Prerequisites — Finding Tax Codes and Account Codes
         *
         *     Before reconciling, you need two pieces of information:
         *
         *     - **Account codes**: Retrieve the entity's chart of accounts via `GET /api/public/v1/entities/{entityId}/charts`. Use the `code` field (e.g., "2030") in the assignment `code` field below.
         *     - **Tax codes**: Retrieve the entity's tax rates via `GET /api/public/v1/entities` (filter by `entityId`). The `taxRates[].code` field (e.g., "GST15", "EXEMPT", "ZERO") is used in the assignment `taxCode` field below.
         *
         *     ## Integration Flow
         *
         *     1. **GET `/entities`** - Retrieve entity with available `taxRates[]`
         *     2. **GET `/entities/{entityId}/transactions`** - List unreconciled transactions
         *     3. **POST `/entities/{entityId}/transactions/{transactionId}/reconcile`** - Reconcile with:
         *        - Select appropriate account (from entity's chart of accounts)
         *        - Select tax rate using `taxCode` from step 1
         *        - Specify `taxMode` based on whether your amounts include/exclude tax
         *     4. System validates and creates journal entries with tax lines automatically
         *
         *     ## Important Notes
         *
         *     - The transaction amount must equal the sum of assignment debits/credits
         *     - Each assignment line requires a valid `taxCode` from the entity's tax rates
         *     - Generated tax lines are automatically created and linked to parent lines
         *     - Use the entity's `defaultTaxAccountId` (GST account) for tax collection/payment
         *
         *     ## Settling an Invoice
         *
         *     Send `invoiceId` instead of `assignment` to record the transaction as a payment of a
         *     finalised invoice. The invoice governs the coding, and the payment is allocated to it:
         *     - A payment smaller than what is owing leaves the invoice open with the rest still owing;
         *       a later payment can name the same invoice.
         *     - A payment that covers what is owing marks the invoice paid.
         *     - A payment larger than what is owing marks it paid and keeps the excess as the
         *       customer's credit.
         */
        post: operations["transactions.reconcile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/transactions/{transactionId}/reverse": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reverse a bank transaction reconciliation
         * @description Reverses a previously reconciled bank transaction, making it available for reconciliation again.
         *
         *     ## Business Rules
         *
         *     - Only reconciled transactions can be reversed
         *     - Only bank reconciliation journals (AUTOMATIC type) can be reversed
         *     - The journal must be in POSTED status
         *     - The transaction must belong to the specified entity
         *
         *     ## What Happens During Reversal
         *
         *     1. Creates a reversal journal entry that negates the original reconciliation
         *     2. Updates the reconciliation status to REVERSED
         *     3. Makes the bank transaction available for reconciliation again
         *     4. Maintains full audit trail of the reversal
         *
         *     ## Integration Flow
         *
         *     1. **GET `/entities/{entityId}/transactions`** - Find reconciled transactions to reverse
         *     2. **POST `/entities/{entityId}/transactions/{transactionId}/reverse`** - Reverse the reconciliation
         *     3. The transaction becomes available for new reconciliation via the reconcile endpoint
         */
        post: operations["transactions.reverse"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List bank transactions
         * @description Returns paginated bank transactions for the specified entity with optional date range filtering. By default, transactions dated before the entity's conversion date are hidden, matching the app, and a dateFrom earlier than the conversion date is moved up to it. Pass `includePreConversion=true` to see them. Requires API key authentication and entity access.
         */
        get: operations["transactions.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/trial-balance/compare": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Compare a Xero trial balance with Prosaic
         * @description Read-only monetary comparison in the entity's currency. Supply one row per
         *     Xero account code. Cumulative mode uses asOfDate, and movement mode uses
         *     the inclusive from/to date range. Dates are local to the entity.
         *     When mapping is supplied, each Xero row needs an explicit target, even
         *     when its code is unchanged or its balance is zero. Omit mapping to
         *     match by exact code, then by unique saved mapped code.
         *     The tolerance defaults to zero. Differences are Xero minus Prosaic.
         *     When the supplied amounts are non-zero and an all-zero Prosaic report
         *     is missing recently posted journal lines, the API returns 503.
         */
        post: operations["reports.compareTrialBalance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities/{entityId}/trial-balance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get trial balance report
         * @description Returns a trial balance report for the specified entity. Supports cumulative
         *     and movement modes, optional period comparisons, and flexible grouping.
         *
         *     **Cumulative mode** (default): Balance sheet accounts show all-time cumulative
         *     balances; P&L accounts show current financial year activity.
         *
         *     **Movement mode**: Shows only journal activity within a specified date range
         *     for all account types. Use `movementStartDate` and `movementEndDate` to specify
         *     the range; when omitted the service defaults to the current financial year.
         */
        get: operations["reports.trialBalance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/entities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List entities
         * @description Returns all entities that the authenticated user has access to within their workspace. Optionally filter by entity ID or client ID.
         *
         *     **Important**: This endpoint is the primary source for entity-level reference data including:
         *     - `taxRates[]` — Available tax rates (GST codes) for each entity. Use `taxRates[].code` when reconciling transactions or creating chart accounts.
         *     - `bankAccounts[]` — Linked bank accounts for each entity. Each bank account includes its linked GL account at `bankAccounts[].entityAccount` (use `entityAccount.id` when posting journals or reconciling against the bank).
         *     - `clients[]` — Client users associated with each entity.
         *
         *     **Chart of accounts**: The `currentTemplateId` field references the *template* the entity was provisioned from — it is **not** the entity's actual chart of accounts. To fetch the entity's GL accounts (including bank-account-linked accounts and any custom accounts), call `GET /api/public/v1/entities/{entityId}/charts`.
         */
        get: operations["entities.list"];
        put?: never;
        /**
         * Create an entity
         * @description Creates an entity in the workspace associated with the API key. When GST registration, number, filing period and filing start date are set, recommend setting autoCreateGstReturns to true. Ask the user to confirm before enabling automatic draft creation. The API accepts areGstReportsAutomated as a deprecated alias.
         */
        post: operations["entities.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/extensions/{extensionId}/http": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Make an outbound request through an extension connection
         * @description Performs one guarded HTTP request to a third party on behalf of an
         *     extension. The credential for the named connection is attached
         *     server-side — the caller never supplies or receives it.
         *
         *     Requires a token minted for the extension named in the path. API keys
         *     and ordinary user tokens are rejected.
         *
         *     Requires an extension-scoped token whose ext_id matches extensionId. Ordinary API keys and user OAuth tokens cannot call this endpoint. The embedded status/ok describe the upstream response, which can fail inside HTTP 200.
         */
        post: operations["extensions.request"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/global-accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List all global accounts
         * @description Returns the full system account library (global accounts). These are the master accounts from which templates are built. Requires API key authentication.
         */
        get: operations["globalAccounts.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/gst-returns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List GST returns across the workspace
         * @description Returns paginated GST returns for every entity in the workspace the
         *     caller can see, newest period first. The entity-scoped endpoint
         *     (`/entities/{entityId}/gst-returns`) returns the same rows for one
         *     entity; use `entityId` here to narrow without changing endpoint.
         *
         *     Each row carries the return's lifecycle status, its period, its filing due date,
         *     its net GST position (IRD Box 15) and a count of bank transactions in the period
         *     that are not yet reconciled.
         *
         *     **Box 15 is only present once the return has been calculated.** A draft that has
         *     never been finalised reports `netGstPosition: null`. Use the entity detail endpoint
         *     to get live, calculated box amounts for a draft.
         *
         *     **Period and due dates are New Zealand calendar days** (`YYYY-MM-DD`), not UTC
         *     instants. A GST period runs from the first moment of `dateFrom` to the last moment
         *     of `dateTo`, both in NZ time.
         *
         *     By default, draft returns whose period has not started yet are hidden, matching
         *     what the Prosaic UI shows. Pass `includeFutureDrafts=true` to see them.
         */
        get: operations["gstReturns.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/industry-codes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search business industry codes
         * @description Search NZ BIC codes or AU ANZSIC 2006 classes according to the authenticated workspace country. Search by code or activity words. Returns up to 50 matches.
         */
        get: operations["industryCodes.search"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/invoices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List invoices
         * @description Returns invoices in the active workspace that the authenticated user can
         *     access. Results are paginated and can be narrowed by client or entity.
         *     When both filters are supplied, an invoice must match both.
         */
        get: operations["invoices.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get current user information
         * @description Returns the authenticated user's information, including their workspaces,
         *     the workspace selected for this request and whether they have connected bank accounts.
         *
         *     This endpoint is intended for the Expenses app to determine:
         *     - User type (accountant vs individual) based on workspace roles
         *     - Whether to prompt for bank account connection
         *     - Which workspaces/clients the user has access to
         */
        get: operations["me.retrieve"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/nzbn/{nzbn}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get NZBN business details
         * @description Returns the registered business, its catalogue industry code and GST number when available from the register.
         */
        get: operations["nzbn.retrieve"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/nzbn/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search the NZBN Register
         * @description Search by business name or NZBN. Returns up to ten results with an industry code when one is available in the catalogue.
         */
        get: operations["nzbn.search"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/report-categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List report groups and categories for the authorised workspace
         * @description Returns the complete stored taxonomy for the authorised workspace's country. Parent IDs and sort order describe the group tree. Headings are structure only; isAssignable=false prevents their selection. An ordinary group may allow a null category, but bank and asset-account functions can still require one. Category placements are exact, not inherited.
         *     Examples: Operating expenses (exp.operating) is assignable with no category; Retained earnings (equ.retainedearnings) also permits a null category. Expenses (exp) is a heading and cannot be assigned. This endpoint does not change accounts. No country parameter or pagination is required.
         */
        get: operations["reportCategories.listForWorkspace"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * API version information
         * @description Returns information about the Prosaic Public API v1
         */
        get: operations["version.retrieve"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/rules/{ruleId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a rule by ID */
        get: operations["rules.retrieve"];
        put?: never;
        post?: never;
        /** Soft-delete a rule */
        delete: operations["rules.del"];
        options?: never;
        head?: never;
        /** Update a rule */
        patch: operations["rules.update"];
        trace?: never;
    };
    "/api/public/v1/rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List rules
         * @description Returns rules in the workspace associated with the API key. By default returns only active rules.
         */
        get: operations["rules.list"];
        put?: never;
        /**
         * Create a rule
         * @description Creates a new rule in the workspace associated with the API key.
         */
        post: operations["rules.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/scheduled-tasks/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a scheduled task
         * @description Returns a single Prosaic AI scheduled task, including how its last run went.
         */
        get: operations["scheduledTasks.retrieve"];
        put?: never;
        post?: never;
        /**
         * Delete a scheduled task
         * @description Soft-deletes a Prosaic AI scheduled task and unregisters its schedule. The chat
         *     sessions its past runs produced are kept — they are the record of what was spent
         *     and what was changed.
         */
        delete: operations["scheduledTasks.del"];
        options?: never;
        head?: never;
        /**
         * Update a scheduled task
         * @description Updates a Prosaic AI scheduled task. Every field is optional; omitted fields are
         *     left as they are. Supplying `schedule` replaces the cadence, and `isEnabled`
         *     is how a task is paused or resumed.
         */
        patch: operations["scheduledTasks.update"];
        trace?: never;
    };
    "/api/public/v1/scheduled-tasks/{id}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Run a scheduled task now
         * @description Queues one immediate run of the task without touching its schedule. The run is
         *     enqueued rather than executed inline, so a 202 means "accepted", not "finished" —
         *     poll the task and read `lastRunAt` / `lastStatus` to see how it went.
         *
         *     Note the run executes with the task's own settings, which includes writing to the
         *     books unattended when `autoApproveWrites` is true.
         */
        post: operations["scheduledTasks.run"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/scheduled-tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List scheduled tasks
         * @description Returns the Prosaic AI scheduled tasks in the workspace associated with the API key, newest first.
         */
        get: operations["scheduledTasks.list"];
        put?: never;
        /**
         * Create a scheduled task
         * @description Creates a Prosaic AI scheduled task. The task runs its prompt unattended on the
         *     given cadence, in Pacific/Auckland time.
         *
         *     `emailTo` must be the address of a member of the same workspace — a task is a
         *     standing instruction to send a workspace's books somewhere, so arbitrary
         *     recipients are refused with 400.
         */
        post: operations["scheduledTasks.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/transactions/reconcile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reconcile bank transactions (bulk or single)
         * @description Reconciles one or more bank transactions by creating journal entries with automatic tax calculations.
         *     All requests are processed asynchronously via background jobs.
         *
         *     ## Processing
         *
         *     - All transactions are queued for background processing
         *     - Returns `requestId` for tracking
         *     - Transactions are grouped by entity automatically
         *     - Separate jobs created per entity for parallel processing
         *
         *     ## Entity Determination
         *
         *     Unlike other endpoints, this endpoint does **not** require an `entityId` in the path.
         *     Instead, entities are determined from the transactions themselves:
         *     - Each transaction is associated with a bank account
         *     - Each bank account belongs to an entity
         *     - Transactions can span multiple entities (separate jobs per entity)
         *
         *     ## Tax Handling
         *
         *     The system supports three tax modes:
         *
         *     ### NO_TAX
         *     - No tax calculations are performed
         *     - Assignment amounts are used as-is in journal entries
         *     - Use for transfers between accounts or tax-exempt transactions
         *
         *     ### TAX_INCLUSIVE (Default for NZ)
         *     - Assignment amounts **include** tax
         *     - System automatically splits the amount into base and tax components
         *     - **Formula**: `baseAmount = amount / (1 + rate)`, `taxAmount = amount - baseAmount`
         *     - **Example**: $115 with GST 15% → $100 base + $15 GST
         *     - Common for expenses where you know the total paid (including GST)
         *
         *     ### TAX_EXCLUSIVE
         *     - Assignment amounts **exclude** tax
         *     - System adds tax on top of the specified amount
         *     - **Formula**: `taxAmount = amount × rate`, `totalAmount = amount + taxAmount`
         *     - **Example**: $1000 with GST 15% → $1000 base + $150 GST = $1150 total
         *     - Common for income where you invoice a base amount plus GST
         *
         *     ## Important Notes
         *
         *     - Maximum 500 transactions per request
         *     - Each transaction amount must equal the sum of its assignment debits/credits
         *     - Each assignment line requires a valid `taxCode` from the entity's tax rates
         *     - Generated tax lines are automatically created and linked to parent lines
         *     - Transactions already being processed will return a 409 conflict error
         */
        post: operations["transactions.reconcileBulk"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/workspace-fixed-asset-types/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete a workspace fixed asset type
         * @description Soft-deletes a workspace fixed asset type so it is no longer copied
         *     into new entities. Entity-level types already created from it, and the
         *     assets that use them, are left untouched.
         */
        delete: operations["workspaceFixedAssetTypes.del"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/workspace-fixed-asset-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List workspace fixed asset types
         * @description Returns the fixed asset types defined at workspace level for the
         *     workspace associated with the API key. A workspace type names its
         *     accounts by code and is copied into each entity on its assigned chart
         *     templates. Entity-level types live at
         *     /entities/{entityId}/fixed-asset-types.
         */
        get: operations["workspaceFixedAssetTypes.list"];
        put?: never;
        /**
         * Create a workspace fixed asset type
         * @description Creates a fixed asset type in the workspace associated with the API key.
         *     Accounts are named by code and resolved per entity when the type is
         *     copied in. Assign chart templates with `templateIds`; new entities on
         *     those templates receive the type automatically. Set
         *     `applyToExistingEntities` to also copy it into entities already on
         *     those templates now — entities missing an account code, or already
         *     holding a type with the same name or asset account, are skipped and
         *     counted in `applied`.
         */
        post: operations["workspaceFixedAssetTypes.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/xero-chart-proposals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Propose a chart template from Xero accounts
         * @description Read-only preview for the authorised workspace's country. Nothing is saved.
         *     A valid approved report-code placement is marked endpoint. When it is missing,
         *     exact Xero types may fall back to group-only placement: Current Asset to ass.current,
         *     Non-current Asset to ass.noncurrent, Current Liability to lia.current, Non-current Liability
         *     to lia.noncurrent, Direct Costs to exp.cogs, Overhead to exp.operating, and Other Income
         *     to rev.other. Each group must allow group-only accounts. Broad EXP, LIA and ASS codes remain
         *     unresolved. Bank rows and unresolved roles, tax labels and codes are listed as exceptions.
         */
        post: operations["charts.propose"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/public/v1/xero-report-mappings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List approved Xero report-code mappings
         * @description Look up Xero Report Code values in the authorised workspace's country. Each entry gives the Prosaic report group and optional category. Only approved NZ placements that are valid in the current taxonomy are returned. Other countries return an empty lookup. Missing codes require review.
         */
        get: operations["charts.listXeroReportMappings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        ApiSuccessResponse: {
            /** @description The response data */
            data?: Record<string, never>;
            meta?: {
                /** @description Total number of items returned */
                count?: number;
            };
        };
        ApiErrorResponse: {
            /** @description Error message */
            error?: string;
            /** @description Error code for programmatic handling */
            code?: string;
        };
        WorkspaceMismatchError: {
            error: string;
            /** @enum {string} */
            code: "WORKSPACE_MISMATCH";
            details: {
                /** Format: uuid */
                workspaceId: string;
            };
        };
        /**
         * Format: date
         * @description Calendar date in YYYY-MM-DD format (ISO 8601). An optional time suffix (for example `T00:00:00.000Z`) is accepted. Regional formats such as DD-MM-YYYY are rejected.
         * @example 2024-04-01
         */
        IsoDateString: string;
        PublicContact: components["schemas"]["PublicBusinessContact"] | components["schemas"]["PublicIndividualContact"];
        PublicContactBase: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            workspaceId: string;
            /** Format: uuid */
            entityId: string;
            /** @enum {string} */
            status: "active" | "archived";
            displayName: string;
            legalName: string | null;
            identifierScheme: string | null;
            identifier: string | null;
            gstNumber: string | null;
            website: string | null;
            notes: string | null;
            invoiceNotes: string | null;
            /** Format: uuid */
            organisationId: string | null;
            receivesInvoices: boolean;
            addresses: Record<string, never>[];
            phones: Record<string, never>[];
            organisation: {
                /** Format: uuid */
                id: string;
                displayName: string;
            } | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** Format: date-time */
            archivedAt: string | null;
        };
        PublicBusinessContact: components["schemas"]["PublicContactBase"] & {
            /** @enum {string} */
            type: "BUSINESS";
            people: components["schemas"]["PublicContactPerson"][];
        } & {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            type: "BUSINESS";
        };
        PublicIndividualContact: components["schemas"]["PublicContactBase"] & {
            /** @enum {string} */
            type: "INDIVIDUAL";
            emails: components["schemas"]["PublicContactEmail"][];
        } & {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            type: "INDIVIDUAL";
        };
        PublicContactEmail: {
            /** Format: uuid */
            id: string;
            /** Format: email */
            email: string;
            label: string | null;
        };
        PublicContactPerson: {
            /** Format: uuid */
            id: string;
            displayName: string;
            receivesInvoices: boolean;
            /** @enum {string} */
            status: "active" | "archived";
            /** Format: date-time */
            archivedAt: string | null;
            emails: components["schemas"]["PublicContactEmail"][];
        };
        GeneralLedgerEntry: {
            /**
             * Format: uuid
             * @description Journal line ID
             */
            id?: string;
            /**
             * Format: uuid
             * @description Physical journal ID
             */
            journalId?: string;
            /**
             * Format: uuid
             * @description Logical journal ID for deep linking
             */
            logicalJournalId?: string;
            /**
             * Format: date
             * @description Journal date as an NZ calendar date (YYYY-MM-DD). Matches the NZ-timezone period filtering, so a transaction always appears under the same NZ date it is filtered by.
             * @example 2026-05-31
             */
            date?: string;
            /** @description Journal-level narration */
            narration?: string;
            /** @description Line-level description */
            description?: string;
            /** @enum {string} */
            lineType?: "user" | "generated-bank-line" | "generated-tax-line";
            /**
             * Format: uuid
             * @description Parent line ID for tax lines
             */
            parentId?: string | null;
            /** @description Human-readable source label (Bank Rec, Manual Journal, System, Reversal) */
            source?: string;
            /** @description Journal status (posted, voided) */
            journalStatus?: string;
            /** @description Debit amount (5 decimal places) */
            debit?: string;
            /** @description Credit amount (5 decimal places) */
            credit?: string;
            /** @description Net amount (debit - credit, 5 decimal places) */
            net?: string;
            /** @description Gross amount including GST */
            gross?: string;
            /** @description Cumulative account balance after this line, debits minus credits. Positive is a debit balance, negative a credit balance, for every account type. */
            runningBalance?: string;
            /** @description GST amount (positive for expenses, negative for revenue) */
            gstAmount?: string;
            taxRate?: {
                /** Format: uuid */
                id?: string;
                name?: string;
                rate?: string;
            } | null;
            bankTransaction?: {
                /** Format: uuid */
                id?: string;
                /** Format: date */
                date?: string;
                amount?: string;
                /** @enum {string} */
                type?: "DEBIT" | "CREDIT";
                description?: string;
                particulars?: string;
                code?: string;
                merchant?: {
                    id?: string;
                    name?: string;
                    provider?: string;
                    identifier?: string;
                };
                category?: {
                    id?: string;
                    name?: string;
                    groupName?: string;
                    provider?: string;
                };
                bankAccount?: {
                    name?: string;
                    accountNumber?: string;
                    institution?: string;
                };
            } | null;
        };
        TrialBalanceCompareAmounts: {
            debit: string;
            credit: string;
        };
        TrialBalanceComparePlacement: {
            key: string;
            name: string;
        } | null;
        /** @description Saved reporting placement, independent of the legacy subtype; null when unassigned. */
        ReportGroupSummary: {
            /** Format: uuid */
            id: string;
            key: string;
            name: string;
            status: string;
            accountType: string;
        } | null;
        /** @description Saved account meaning; null is valid for a group-only assignment. */
        ReportCategorySummary: {
            /** Format: uuid */
            id: string;
            key: string;
            name: string;
            status: string;
        } | null;
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    "charts.deleteAccount": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                chartId: string;
                accountId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    expectedUpdatedAt?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            success: boolean;
                            entitiesUpdated: number;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Account has journal entries, has children, or is a system account */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart or account not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.updateAccount": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                chartId: string;
                accountId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    expectedTemplateUpdatedAt?: string;
                    name?: string;
                    description?: string | null;
                    /** @enum {string|null} */
                    taxCode?: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT" | null;
                    mappedCode?: string | null;
                    code?: string;
                    id?: string;
                    clientKey?: string;
                    groupKey?: string;
                    categoryKey?: string | null;
                    systemRole?: string | null;
                    expectedUpdatedAt?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entitiesUpdated: number;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation error or business rule violation */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart or account not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The new code conflicts with an existing template or entity account */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.createAccount": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                chartId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    code: string;
                    name?: string | null;
                    parentCode?: string | null;
                    /** @enum {string|null} */
                    taxCode?: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT" | null;
                    description?: string | null;
                    mappedCode?: string | null;
                    id?: string;
                    clientKey?: string;
                    groupKey?: string;
                    categoryKey?: string | null;
                    systemRole?: string | null;
                    expectedUpdatedAt?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string | null;
                            code: string;
                            entitiesUpdated: number;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation error or business rule violation */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description An account with this code already exists, or the code conflicts with a custom entity account */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                chartId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            success: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Cannot delete template with assigned entities */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.listAccounts": {
        parameters: {
            query?: {
                /** @description When true, includes global accounts not in the template (with isIncluded=false). Disables pagination. */
                includeHidden?: boolean;
                /** @description Return the template version and pagination with an empty data array. Use templateUpdatedAt as the saved template version when writing. */
                summary?: boolean;
                /** @description Include the full versioned update payload for a complete, activated template the caller can configure. The editable field is null if no such payload is available. */
                editable?: boolean;
                /** @description Page number (starts at 1). Ignored when includeHidden=true. */
                page?: number;
                /** @description Number of items per page. Ignored when includeHidden=true. */
                pageSize?: number;
            };
            header?: never;
            path: {
                chartId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        editable?: {
                            name: string;
                            description: string | null;
                            expectedUpdatedAt: string;
                            accounts: {
                                id: string;
                                code: string;
                                name: string;
                                expectedUpdatedAt: string;
                                /** @enum {string} */
                                taxCode: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT";
                                groupKey: string;
                                categoryKey: string | null;
                                description: string | null;
                                mappedCode: string | null;
                                systemRole: string | null;
                                /** @enum {boolean} */
                                isIncluded: true;
                            }[];
                        } | null;
                        templateUpdatedAt: string;
                        data: {
                            taxCodeValue: string | null;
                            id: string;
                            updatedAt?: string;
                            reportCategoryReviewedAt?: string | null;
                            reportCategoryReviewVersion?: number;
                            code: string;
                            name: string;
                            type: string;
                            subtype: string;
                            reportGroup: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                            } | null;
                            reportCategory: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                            } | null;
                            taxCode: string;
                            description: string | null;
                            mappedCode: string | null;
                            isSystem: boolean;
                            systemRole?: string | null;
                            parentId?: string | null;
                            isExcluded?: boolean;
                            isIncluded?: boolean;
                            /** @enum {string} */
                            source?: "template" | "overridden" | "custom";
                        }[];
                        meta: {
                            count: number;
                        };
                    } | {
                        editable?: {
                            name: string;
                            description: string | null;
                            expectedUpdatedAt: string;
                            accounts: {
                                id: string;
                                code: string;
                                name: string;
                                expectedUpdatedAt: string;
                                /** @enum {string} */
                                taxCode: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT";
                                groupKey: string;
                                categoryKey: string | null;
                                description: string | null;
                                mappedCode: string | null;
                                systemRole: string | null;
                                /** @enum {boolean} */
                                isIncluded: true;
                            }[];
                        } | null;
                        templateUpdatedAt: string;
                        data: {
                            taxCodeValue: string | null;
                            id: string;
                            updatedAt?: string;
                            reportCategoryReviewedAt?: string | null;
                            reportCategoryReviewVersion?: number;
                            code: string;
                            name: string;
                            type: string;
                            subtype: string;
                            reportGroup: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                            } | null;
                            reportCategory: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                            } | null;
                            taxCode: string;
                            description: string | null;
                            mappedCode: string | null;
                            isSystem: boolean;
                            systemRole?: string | null;
                            parentId?: string | null;
                            isExcluded?: boolean;
                            isIncluded?: boolean;
                            /** @enum {string} */
                            source?: "template" | "overridden" | "custom";
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    } | {
                        editable?: {
                            name: string;
                            description: string | null;
                            expectedUpdatedAt: string;
                            accounts: {
                                id: string;
                                code: string;
                                name: string;
                                expectedUpdatedAt: string;
                                /** @enum {string} */
                                taxCode: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT";
                                groupKey: string;
                                categoryKey: string | null;
                                description: string | null;
                                mappedCode: string | null;
                                systemRole: string | null;
                                /** @enum {boolean} */
                                isIncluded: true;
                            }[];
                        } | null;
                        templateUpdatedAt: string;
                        data: {
                            taxCodeValue: string | null;
                            id: string;
                            updatedAt?: string;
                            reportCategoryReviewedAt?: string | null;
                            reportCategoryReviewVersion?: number;
                            code: string;
                            name: string;
                            type: string;
                            subtype: string;
                            reportGroup: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                            } | null;
                            reportCategory: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                            } | null;
                            taxCode: string;
                            description: string | null;
                            mappedCode: string | null;
                            isSystem: boolean;
                            systemRole?: string | null;
                            parentId?: string | null;
                            isExcluded?: boolean;
                            isIncluded?: boolean;
                            /** @enum {string} */
                            source?: "template" | "overridden" | "custom";
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified chart */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                chartId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    description?: string | null;
                    includeSystemAccounts?: boolean;
                    expectedUpdatedAt?: string;
                    accounts?: {
                        code: string;
                        isIncluded: boolean;
                        name?: string;
                        description?: string | null;
                        /** @enum {string|null} */
                        taxCode?: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT" | null;
                        mappedCode?: string | null;
                        parentCode?: string | null;
                        id?: string;
                        clientKey?: string;
                        groupKey?: string;
                        categoryKey?: string | null;
                        systemRole?: string | null;
                        expectedUpdatedAt?: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            entitiesUpdated: number;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation error or business rule violation. `SYSTEM_ACCOUNT_VALIDATION` includes `details.missingAccounts` listing every required system account absent from the payload. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Account code conflict - new template account codes conflict with custom accounts in entities using this template */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Account code conflict",
                     *       "code": "ACCOUNT_CODE_CONFLICT",
                     *       "details": {
                     *         "accountCode": "1100",
                     *         "accountCodes": [
                     *           "1100",
                     *           "1200"
                     *         ],
                     *         "conflictingEntityIds": [
                     *           "550e8400-e29b-41d4-a716-446655440001"
                     *         ],
                     *         "conflictingEntities": [
                     *           {
                     *             "entityId": "550e8400-e29b-41d4-a716-446655440001",
                     *             "entityName": "Acme Ltd",
                     *             "conflictingAccountCodes": [
                     *               "1100",
                     *               "1200"
                     *             ]
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @example Account code conflict */
                        error: string;
                        /** @enum {string} */
                        code: "ACCOUNT_CODE_CONFLICT";
                        details?: {
                            /** @description (deprecated) Use accountCodes[0] for backward compatibility */
                            accountCode?: string;
                            /** @description All new account codes that conflict with entity custom accounts */
                            accountCodes?: string[];
                            /** @description Entity IDs that have conflicting custom accounts */
                            conflictingEntityIds?: string[];
                            conflictingEntities?: {
                                /** Format: uuid */
                                entityId?: string;
                                entityName?: string;
                                /** @description Account codes in this entity that conflict */
                                conflictingAccountCodes?: string[];
                            }[];
                        };
                    };
                };
            };
        };
    };
    "charts.list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            accountCount: number;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    accounts: {
                        code: string;
                        name: string;
                        isIncluded: boolean;
                        type?: string;
                        subtype?: string | null;
                        /** @enum {string|null} */
                        taxCode?: "NZ_GST_15_INC" | "NZ_GST_15_EXP" | "NZ_GST_0_NONE" | "NZ_GST_0_ZERO" | "AU_GST_10_INC" | "AU_GST_10_EXP" | "AU_GST_0_NONE" | "AU_GST_0_INPUT" | "AU_GST_0_EXPORT" | null;
                        description?: string | null;
                        mappedCode?: string | null;
                        parentCode?: string | null;
                        id?: string;
                        clientKey?: string;
                        groupKey?: string;
                        categoryKey?: string | null;
                        systemRole?: string | null;
                        expectedUpdatedAt?: string;
                    }[];
                    expectedWorkspaceId?: string;
                    description?: string;
                    includeSystemAccounts?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            workspace: {
                                id: string;
                                name: string;
                            };
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation error. Invalid rows return up to 50 indexed issues and the total found at the failing validation stage. Duplicate codes still return 409. `SYSTEM_ACCOUNT_VALIDATION` includes `details.missingAccounts` when required system accounts are absent. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example Missing required system accounts: 8500 (GST), 8950 (Rounding). All system accounts must be included in the template with isIncluded: true. */
                        error: string;
                        /** @example SYSTEM_ACCOUNT_VALIDATION */
                        code: string;
                        details?: {
                            totalAccountIssues?: number;
                            accountIssues?: {
                                /** @description Zero-based position in the submitted accounts array. */
                                index: number;
                                accountCode: string | null;
                                field: string;
                                reason: string;
                                message: string;
                                allowed?: string[];
                            }[];
                            missingAccounts?: {
                                /** @example 8500 */
                                code?: string;
                                /** @example GST */
                                name?: string;
                            }[];
                        };
                    };
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description A workspace mismatch or an account conflict. The request makes no changes. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error: string;
                        /** @example WORKSPACE_MISMATCH */
                        code: string;
                        details?: {
                            /**
                             * Format: uuid
                             * @description Authenticated workspace ID on a workspace mismatch.
                             */
                            workspaceId?: string;
                        };
                    };
                };
            };
        };
    };
    "clients.listBankAccounts": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            balance: {
                                current: string;
                                available: string | null;
                                limit: string | null;
                                currency: string;
                                overdrawn: boolean | null;
                                asAt: string | null;
                            } | null;
                            id: string;
                            entityId: string | null;
                            externalId: string;
                            name: string;
                            alias: string | null;
                            institution: string | null;
                            accountNumber: string | null;
                            logoUrl: string | null;
                            type: string;
                            sourceType: string | null;
                            entityAccount: {
                                id: string;
                                updatedAt?: string;
                                reportCategoryReviewedAt?: string | null;
                                reportCategoryReviewVersion?: number;
                                code: string;
                                name: string;
                                type: string;
                                subtype: string;
                                reportGroup: {
                                    id: string;
                                    key: string;
                                    name: string;
                                    status: string;
                                    accountType: string;
                                } | null;
                                reportCategory: {
                                    id: string;
                                    key: string;
                                    name: string;
                                    status: string;
                                } | null;
                                taxCode: string;
                                description: string | null;
                                mappedCode: string | null;
                                isSystem: boolean;
                                systemRole?: string | null;
                                parentId?: string | null;
                                isExcluded?: boolean;
                                isIncluded?: boolean;
                                /** @enum {string} */
                                source?: "template" | "overridden" | "custom";
                            } | null;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key/token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - User does not have access to this client */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Client not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "clients.createOnboardingLink": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    integrationId?: string;
                    callbackURL?: string;
                    state?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            magicLink: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
        };
    };
    "clients.listTransactions": {
        parameters: {
            query?: {
                /**
                 * @description Comma-separated list of bank account IDs to filter by
                 * @example uuid1,uuid2,uuid3
                 */
                bankAccountIds?: string[];
                /**
                 * @description Start date for filtering transactions (ISO 8601 format)
                 * @example 2024-04-01
                 */
                dateFrom?: string;
                /**
                 * @description End date for filtering transactions (ISO 8601 format)
                 * @example 2025-03-31
                 */
                dateTo?: string;
                /** @description Filter by reconciliation status */
                reconciliationStatus?: "reconciled" | "unreconciled";
                /** @description Page number (starts at 1) */
                page?: number;
                /** @description Number of items per page */
                pageSize?: number;
            };
            header?: never;
            path: {
                clientId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            entityId: string | null;
                            /** @enum {string} */
                            reconciliationStatus: "reconciled" | "unreconciled";
                            journalId: string | null;
                            bankAccount: {
                                id: string;
                                entityId: string | null;
                                externalId: string;
                                name: string;
                                alias: string | null;
                                institution: string | null;
                                accountNumber: string | null;
                                logoUrl: string | null;
                                type: string;
                                sourceType: string | null;
                                entityAccount: {
                                    id: string;
                                    updatedAt?: string;
                                    reportCategoryReviewedAt?: string | null;
                                    reportCategoryReviewVersion?: number;
                                    code: string;
                                    name: string;
                                    type: string;
                                    subtype: string;
                                    reportGroup: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                        accountType: string;
                                    } | null;
                                    reportCategory: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                    } | null;
                                    taxCode: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    isSystem: boolean;
                                    systemRole?: string | null;
                                    parentId?: string | null;
                                    isExcluded?: boolean;
                                    isIncluded?: boolean;
                                    /** @enum {string} */
                                    source?: "template" | "overridden" | "custom";
                                } | null;
                            };
                            merchant: {
                                id: string;
                                name: string;
                                provider: string | null;
                                identifier: string;
                            } | null;
                            category: {
                                id: string;
                                name: string;
                                identifier: string;
                            } | null;
                            user: {
                                id: string;
                                email: string;
                                name: string | null;
                                tradingName: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            };
                            suggestions?: {
                                id: string;
                                sourceType: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                confidence: string;
                                status: string;
                                ruleId: string | null;
                                ruleName: string | null;
                                lines: {
                                    id: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    proportion: string | null;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    credit: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    debit: string;
                                    entityAccountId: string;
                                    entityAccount: {
                                        id: string;
                                        code: string;
                                        name: string;
                                    };
                                    taxRateId: string | null;
                                    taxRate: {
                                        id: string;
                                        code: string;
                                        name: string;
                                        description: string | null;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        rate: string;
                                    } | null;
                                }[];
                            }[];
                            id: string;
                            /** Format: date-time */
                            date: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            amount: string;
                            description: string;
                            type: string;
                            particulars: string | null;
                            code: string | null;
                            reference: string | null;
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Bad request - invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key/token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - User does not have access to this client */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Client not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "clients.list": {
        parameters: {
            query?: {
                /** @description Filter by specific client ID */
                clientId?: string;
                /** @description Filter by client email address */
                email?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            email: string;
                            name: string | null;
                            tradingName: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            bankAccounts: {
                                id: string;
                                name: string;
                            }[];
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Workspace not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "clients.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    email: string;
                    expectedWorkspaceId?: string;
                    tradingName?: string;
                    sendInvite?: boolean;
                    message?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            email: string;
                            name: string | null;
                            tradingName: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            bankAccounts: {
                                id: string;
                                name: string;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        details?: Record<string, never>[];
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Workspace not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description The authenticated workspace differs from expectedWorkspaceId (WORKSPACE_MISMATCH). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkspaceMismatchError"];
                };
            };
            /** @description Invitation email rate limit exceeded */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "contacts.list": {
        parameters: {
            query?: {
                entityId?: string;
                type?: "BUSINESS" | "INDIVIDUAL";
                status?: "active" | "archived" | "all";
                updatedSince?: string;
                page?: number;
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: ({
                            /** @enum {string} */
                            type: "BUSINESS";
                            people: {
                                id: string;
                                displayName: string;
                                receivesInvoices: boolean;
                                /** @enum {string} */
                                status: "active" | "archived";
                                /** Format: date-time */
                                archivedAt: string | null;
                                emails: {
                                    id: string;
                                    email: string;
                                    label: string | null;
                                }[];
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        } | {
                            /** @enum {string} */
                            type: "INDIVIDUAL";
                            emails: {
                                id: string;
                                email: string;
                                label: string | null;
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        })[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Invalid query parameters. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role or token scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bankAccounts.importTransactions": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                bankAccountId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    filename: string;
                    transactions: {
                        date: string;
                        description: string;
                        amount: number;
                        transactionType?: string;
                        payee?: string;
                        code?: string;
                        reference?: string;
                        particulars?: string;
                        bankTransactionId?: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            bankAccountId: string;
                            bankAccountName: string;
                            importId: string | null;
                            transactionsImported: number;
                            transactionsSkipped: number;
                            message: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /**
             * @description Invalid body (`VALIDATION_ERROR`, `INVALID_ROW_DATE`,
             *     `ZERO_AMOUNT_TRANSACTION`), a bank feed account
             *     (`BANK_ACCOUNT_NOT_CSV`), or an account missing its owner or bank
             *     (`BANK_ACCOUNT_NOT_IMPORTABLE`)
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invalid or missing API key or token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The entity or bank account wasn't found, or isn't accessible (`BANK_ACCOUNT_NOT_FOUND`) */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bankAccounts.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    clientId: string;
                    accountNumber: string;
                    name?: string;
                    institution?: string;
                    mappedCode?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            bankAccountId: string;
                            chartAccountId: string;
                            chartAccountCode: string;
                            chartAccountName: string;
                            bankAccountName: string;
                            institution: string | null;
                            accountNumber: string;
                            mappedCode: string | null;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid JSON or request body */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invalid or missing API key or token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not accessible or client not found for this entity */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bank account number conflicts with an existing account for the client */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bankAccounts.createWithTransactions": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    filename: string;
                    transactions: {
                        date: string;
                        description: string;
                        amount: number;
                        transactionType?: string;
                        payee?: string;
                        code?: string;
                        reference?: string;
                        particulars?: string;
                        bankTransactionId?: string;
                    }[];
                    name: string;
                    institution: string;
                    accountNumber?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            bankAccountId: string;
                            bankAccountName: string;
                            institution: string | null;
                            accountNumber: string | null;
                            importId: string | null;
                            transactionsImported: number;
                            message: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid body (`VALIDATION_ERROR`, `INVALID_ROW_DATE`, `ZERO_AMOUNT_TRANSACTION`) */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invalid or missing API key or token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or not accessible */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bankAccounts.link": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    bankAccountIds: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string | null;
                            externalId: string;
                            name: string;
                            alias: string | null;
                            institution: string | null;
                            accountNumber: string | null;
                            logoUrl: string | null;
                            type: string;
                            sourceType: string | null;
                            entityAccount: {
                                id: string;
                                updatedAt?: string;
                                reportCategoryReviewedAt?: string | null;
                                reportCategoryReviewVersion?: number;
                                code: string;
                                name: string;
                                type: string;
                                subtype: string;
                                reportGroup: {
                                    id: string;
                                    key: string;
                                    name: string;
                                    status: string;
                                    accountType: string;
                                } | null;
                                reportCategory: {
                                    id: string;
                                    key: string;
                                    name: string;
                                    status: string;
                                } | null;
                                taxCode: string;
                                description: string | null;
                                mappedCode: string | null;
                                isSystem: boolean;
                                systemRole?: string | null;
                                parentId?: string | null;
                                isExcluded?: boolean;
                                isIncluded?: boolean;
                                /** @enum {string} */
                                source?: "template" | "overridden" | "custom";
                            } | null;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation failed (`VALIDATION_ERROR`), an ID does not exist (`INVALID_BANK_ACCOUNT_IDS`), or an account does not belong to a client of the entity (`BANK_ACCOUNTS_CLIENT_MISMATCH`) */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key/token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or not accessible */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description An account is already linked to a different entity (`BANK_ACCOUNT_ASSIGNED_TO_DIFFERENT_ENTITY`) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.hold": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                billId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    reason?: string | null;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            contactId: string | null;
                            fileId: string | null;
                            supplierInvoiceNumber: string | null;
                            reference: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            supplier: {
                                name: string;
                                /** @enum {string|null} */
                                contactType?: "BUSINESS" | "INDIVIDUAL" | null;
                                gstNumber?: string | null;
                                address?: string | null;
                            } | null;
                            supplierName: string;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            notes: string | null;
                            /** Format: date-time */
                            heldAt: string | null;
                            holdReason: string | null;
                            reviewerId: string | null;
                            sentBackReason: string | null;
                            sentBackById: string | null;
                            /** Format: date-time */
                            sentBackAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                entityAccountId: string | null;
                                position: number;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                amount: number;
                                taxAmount: number;
                                taxAmountStated: boolean;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid JSON, reason or unknown field (VALIDATION_ERROR). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill is not approved (BILL_NOT_EDITABLE). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill hold failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.release": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                billId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            contactId: string | null;
                            fileId: string | null;
                            supplierInvoiceNumber: string | null;
                            reference: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            supplier: {
                                name: string;
                                /** @enum {string|null} */
                                contactType?: "BUSINESS" | "INDIVIDUAL" | null;
                                gstNumber?: string | null;
                                address?: string | null;
                            } | null;
                            supplierName: string;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            notes: string | null;
                            /** Format: date-time */
                            heldAt: string | null;
                            holdReason: string | null;
                            reviewerId: string | null;
                            sentBackReason: string | null;
                            sentBackById: string | null;
                            /** Format: date-time */
                            sentBackAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                entityAccountId: string | null;
                                position: number;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                amount: number;
                                taxAmount: number;
                                taxAmountStated: boolean;
                            }[];
                        };
                    };
                };
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill is not approved (BILL_NOT_EDITABLE). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill release failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                billId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            contactId: string | null;
                            fileId: string | null;
                            supplierInvoiceNumber: string | null;
                            reference: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            supplier: {
                                name: string;
                                /** @enum {string|null} */
                                contactType?: "BUSINESS" | "INDIVIDUAL" | null;
                                gstNumber?: string | null;
                                address?: string | null;
                            } | null;
                            supplierName: string;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            notes: string | null;
                            /** Format: date-time */
                            heldAt: string | null;
                            holdReason: string | null;
                            reviewerId: string | null;
                            sentBackReason: string | null;
                            sentBackById: string | null;
                            /** Format: date-time */
                            sentBackAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                entityAccountId: string | null;
                                position: number;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                amount: number;
                                taxAmount: number;
                                taxAmountStated: boolean;
                            }[];
                        };
                    };
                };
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill retrieval failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                billId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                    };
                };
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Only drafts can be deleted (BILL_NOT_EDITABLE). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill deletion failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                billId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": ({
                    /** @enum {string} */
                    status: "APPROVED";
                } | {
                    /** @enum {string} */
                    status: "IN_REVIEW";
                    reviewerId?: string | null;
                } | {
                    /** @enum {string} */
                    status: "DRAFT";
                    reason?: string;
                } | {
                    /** @enum {string} */
                    status: "VOIDED";
                }) | {
                    contactId?: string | null;
                    fileId?: string | null;
                    supplierInvoiceNumber?: string | null;
                    reference?: string | null;
                    /** @enum {string} */
                    taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    supplierName?: string;
                    notes?: string | null;
                    issueDate?: string;
                    dueDate?: string | null;
                    lines?: {
                        description: string;
                        taxRateCode: string;
                        quantity: string;
                        unitPrice: string;
                        taxRate: string;
                        entityAccountId?: string | null;
                        taxAmount?: string | null;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            contactId: string | null;
                            fileId: string | null;
                            supplierInvoiceNumber: string | null;
                            reference: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            supplier: {
                                name: string;
                                /** @enum {string|null} */
                                contactType?: "BUSINESS" | "INDIVIDUAL" | null;
                                gstNumber?: string | null;
                                address?: string | null;
                            } | null;
                            supplierName: string;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            notes: string | null;
                            /** Format: date-time */
                            heldAt: string | null;
                            holdReason: string | null;
                            reviewerId: string | null;
                            sentBackReason: string | null;
                            sentBackById: string | null;
                            /** Format: date-time */
                            sentBackAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                entityAccountId: string | null;
                                position: number;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                amount: number;
                                taxAmount: number;
                                taxAmountStated: boolean;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid input (VALIDATION_ERROR) or incomplete bill with structured issues (BILL_INCOMPLETE). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bill or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Lifecycle or live-payment conflict (BILL_NOT_EDITABLE), or accounting period locked (ACCOUNTING_PERIOD_LOCKED). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill update failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.list": {
        parameters: {
            query?: {
                page?: number;
                pageSize?: number;
                /** @description Comma-separated DRAFT, IN_REVIEW, AWAITING_PAYMENT, PART_PAID, OVERDUE, ON_HOLD, PAID or VOIDED. */
                displayStatuses?: string;
                contactId?: string;
                dueDateFrom?: string;
                dueDateTo?: string;
                /** @description Supplier name or supplier invoice number. */
                search?: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            supplierName: string;
                            supplierInvoiceNumber: string | null;
                            reference: string | null;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            status: string;
                            /** @enum {string} */
                            displayStatus: "IN_REVIEW" | "DRAFT" | "VOIDED" | "AWAITING_PAYMENT" | "PART_PAID" | "OVERDUE" | "ON_HOLD" | "PAID";
                            total: number;
                            amountPaid: string;
                            amountDue: string | null;
                            /** Format: date-time */
                            heldAt: string | null;
                            holdReason: string | null;
                            reviewerId: string | null;
                            entity: {
                                id: string;
                                name: string;
                            };
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Invalid filters or pagination (VALIDATION_ERROR). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill listing failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "bills.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    issueDate: string;
                    reference?: string | null;
                    notes?: string | null;
                    contactId?: string | null;
                    fileId?: string | null;
                    supplierInvoiceNumber?: string | null;
                    /** @enum {string} */
                    taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    supplierName?: string;
                    dueDate?: string | null;
                    lines?: {
                        description: string;
                        taxRateCode: string;
                        quantity: string;
                        unitPrice: string;
                        taxRate: string;
                        entityAccountId?: string | null;
                        taxAmount?: string | null;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            contactId: string | null;
                            fileId: string | null;
                            supplierInvoiceNumber: string | null;
                            reference: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            supplier: {
                                name: string;
                                /** @enum {string|null} */
                                contactType?: "BUSINESS" | "INDIVIDUAL" | null;
                                gstNumber?: string | null;
                                address?: string | null;
                            } | null;
                            supplierName: string;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            notes: string | null;
                            /** Format: date-time */
                            heldAt: string | null;
                            holdReason: string | null;
                            reviewerId: string | null;
                            sentBackReason: string | null;
                            sentBackById: string | null;
                            /** Format: date-time */
                            sentBackAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                entityAccountId: string | null;
                                position: number;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                amount: number;
                                taxAmount: number;
                                taxAmountStated: boolean;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid JSON, bill input, contact, account, tax code or file (VALIDATION_ERROR). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected bill creation failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "changeSets.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    operations: ({
                        /** @enum {string} */
                        type: "journal.post";
                        payload: {
                            narration: string;
                            date: string;
                            lines: {
                                entityAccountId: string;
                                credit: number;
                                debit: number;
                                taxRateId: string;
                                description?: string;
                            }[];
                            /** @enum {string} */
                            taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                        };
                    } | {
                        /** @enum {string} */
                        type: "reconcile";
                        payload: {
                            transactionId: string;
                            assignment: {
                                code: string;
                                name: string;
                                taxCode: string;
                                credit?: number;
                                debit?: number;
                                description?: string;
                            }[];
                            narration?: string;
                            /** @enum {string} */
                            taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                            confidence?: number;
                            reasoning?: string;
                        };
                    })[];
                    sessionId?: string;
                    agentSessionId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                        data: {
                            id: string;
                            status: string;
                            contentHash: string;
                        };
                    };
                };
            };
            /** @description Invalid body */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description TOKEN_READ_ONLY / TOKEN_ENTITY_MISMATCH / ENTITY_ACCESS_DENIED */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity has no workspace */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description CHANGE_SET_INVALID — an operation failed validation (e.g. amounts do not sum */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Failed to record the change-set */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                accountId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            success: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description The account is a parent, has children or journal entries, or has an operational link that prevents deletion (DELETE_RESTRICTED). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Account or entity not found, or required permission missing */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.reset": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                accountId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            success: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Account not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                accountId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    reporting?: {
                        groupKey: string;
                        categoryKey: string | null;
                        expected: {
                            groupKey: string;
                            categoryKey: string | null;
                        } | null;
                    };
                    name?: string;
                    description?: string | null;
                    taxCode?: string;
                    mappedCode?: string | null;
                    code?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            updatedAt?: string;
                            reportCategoryReviewedAt?: string | null;
                            reportCategoryReviewVersion?: number;
                            code: string;
                            name: string;
                            type: string;
                            subtype: string;
                            reportGroup: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                            } | null;
                            reportCategory: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                            } | null;
                            taxCode: string;
                            description: string | null;
                            mappedCode: string | null;
                            isSystem: boolean;
                            systemRole?: string | null;
                            parentId?: string | null;
                            isExcluded?: boolean;
                            isIncluded?: boolean;
                            /** @enum {string} */
                            source?: "template" | "overridden" | "custom";
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation error or business rule violation */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Account not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.previewChanges": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    expectedTemplateId: string | null;
                    updates?: {
                        code: string;
                        changes: {
                            name?: string;
                            description?: string | null;
                            taxCode?: string;
                            mappedCode?: string | null;
                            code?: string;
                            reporting?: {
                                groupKey: string;
                                categoryKey: string | null;
                            };
                        };
                    }[];
                    creations?: {
                        code: string;
                        name: string;
                        taxCode: string;
                        reporting: {
                            groupKey: string;
                            categoryKey: string | null;
                        };
                        description?: string | null;
                        mappedCode?: string | null;
                    }[];
                    removals?: {
                        code: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            previewToken: string;
                            counts: {
                                updates: number;
                                creations: number;
                                removals: number;
                            };
                            updates: {
                                before: {
                                    code: string;
                                    name: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    taxCode: string;
                                    reporting: {
                                        groupKey: string;
                                        categoryKey: string | null;
                                    } | null;
                                };
                                after: {
                                    code: string;
                                    name: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    taxCode: string;
                                    reporting: {
                                        groupKey: string;
                                        categoryKey: string | null;
                                    } | null;
                                };
                            }[];
                            creations: {
                                code: string;
                                name: string;
                                description: string | null;
                                mappedCode: string | null;
                                taxCode: string;
                                reporting: {
                                    groupKey: string;
                                    categoryKey: string | null;
                                } | null;
                            }[];
                            removals: {
                                code: string;
                                name: string;
                                description: string | null;
                                mappedCode: string | null;
                                taxCode: string;
                                reporting: {
                                    groupKey: string;
                                    categoryKey: string | null;
                                } | null;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid request or blocked chart rows */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Token is restricted to a different entity or to reads */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or required permission missing */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Template or chart input policy changed */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Failed to preview the chart changes */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart input or permission policy unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.applyChanges": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    expectedTemplateId: string | null;
                    previewToken: string;
                    idempotencyKey: string;
                    updates?: {
                        code: string;
                        changes: {
                            name?: string;
                            description?: string | null;
                            taxCode?: string;
                            mappedCode?: string | null;
                            code?: string;
                            reporting?: {
                                groupKey: string;
                                categoryKey: string | null;
                            };
                        };
                    }[];
                    creations?: {
                        code: string;
                        name: string;
                        taxCode: string;
                        reporting: {
                            groupKey: string;
                            categoryKey: string | null;
                        };
                        description?: string | null;
                        mappedCode?: string | null;
                    }[];
                    removals?: {
                        code: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            counts: {
                                updates: number;
                                creations: number;
                                removals: number;
                            };
                            createdAccountIds: string[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Token is restricted to a different entity or to reads */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or required permission missing */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Stale preview */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Failed to apply chart changes */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Chart input or permission policy unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.restore": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                templateAccountId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            success: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description The parent account must be restored first, the account code is already in use, or restoring would conflict with an assigned system role (SYSTEM_ACCOUNT_CONFLICT). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Template account no longer exists (chart template may have been updated) */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entityAccounts.list": {
        parameters: {
            query?: {
                /** @description Include system-generated accounts (GST, Rounding, Retained Earnings, etc.) in the response. Defaults to true so all account codes are available for mapping (e.g. importing a trial balance or journals). Pass includeSystem=false to exclude system accounts. */
                includeSystem?: string;
                /** @description Include accounts that have been excluded from the entity's chart. When true, excluded accounts are returned with isExcluded=true flag, and their data comes from the template account. */
                includeExcluded?: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            updatedAt?: string;
                            reportCategoryReviewedAt?: string | null;
                            reportCategoryReviewVersion?: number;
                            code: string;
                            name: string;
                            type: string;
                            subtype: string;
                            reportGroup: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                            } | null;
                            reportCategory: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                            } | null;
                            taxCode: string;
                            description: string | null;
                            mappedCode: string | null;
                            isSystem: boolean;
                            systemRole?: string | null;
                            parentId?: string | null;
                            isExcluded?: boolean;
                            isIncluded?: boolean;
                            /** @enum {string} */
                            source?: "template" | "overridden" | "custom";
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "entityAccounts.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    code: string;
                    name: string;
                    taxCode: string;
                    reporting?: {
                        groupKey: string;
                        categoryKey: string | null;
                    };
                    parentAccountId?: string;
                    parentAccountCode?: string;
                    parentMappedCode?: string;
                    description?: string | null;
                    mappedCode?: string | null;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            updatedAt?: string;
                            reportCategoryReviewedAt?: string | null;
                            reportCategoryReviewVersion?: number;
                            code: string;
                            name: string;
                            type: string;
                            subtype: string;
                            reportGroup: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                            } | null;
                            reportCategory: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                            } | null;
                            taxCode: string;
                            description: string | null;
                            mappedCode: string | null;
                            isSystem: boolean;
                            systemRole?: string | null;
                            parentId?: string | null;
                            isExcluded?: boolean;
                            isIncluded?: boolean;
                            /** @enum {string} */
                            source?: "template" | "overridden" | "custom";
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Bad request - validation error or business rule violation */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description Error message */
                        error?: string;
                        /** @description Error code */
                        code?: string;
                        /** @description Additional error details (for template conflicts) */
                        details?: {
                            templateAccountId?: string;
                            isExcluded?: boolean;
                        };
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Parent account not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Parent account not found",
                     *       "code": "PARENT_NOT_FOUND"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Conflict - account code already exists */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Account with code 2030.100 already exists in this entity",
                     *       "code": "DUPLICATE_CODE"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "contacts.archive": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                contactId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    archivePeople?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "archived" | "last-person";
                    };
                };
            };
            /** @description Invalid contact ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient workspace role or entity permission. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Contact or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Archiving would leave a live business without a person to invoice. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "contacts.restore": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                contactId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    restorePeople?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "restored";
                    };
                };
            };
            /** @description Invalid contact ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient workspace role or entity permission. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Contact or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "contacts.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                contactId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @enum {string} */
                            type: "BUSINESS";
                            people: {
                                id: string;
                                displayName: string;
                                receivesInvoices: boolean;
                                /** @enum {string} */
                                status: "active" | "archived";
                                /** Format: date-time */
                                archivedAt: string | null;
                                emails: {
                                    id: string;
                                    email: string;
                                    label: string | null;
                                }[];
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        } | {
                            /** @enum {string} */
                            type: "INDIVIDUAL";
                            emails: {
                                id: string;
                                email: string;
                                label: string | null;
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        };
                    };
                };
            };
            /** @description Invalid contact ID. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient workspace role. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Contact or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "contacts.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                contactId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "last-person" | "deleted" | "has-history";
                    };
                };
            };
            /** @description Invalid contact ID. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient workspace role or entity permission. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Contact or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Contact has invoice history or removal would leave a business without a person to invoice. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "contacts.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                contactId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    displayName?: string;
                    email?: {
                        email: string;
                        label?: string | null;
                    } | null;
                    people?: {
                        receivesInvoices?: boolean;
                        id?: string;
                        email?: string;
                        label?: string;
                        displayName?: string;
                    }[];
                    phones?: {
                        id: string;
                        number: string;
                        label?: string;
                        isPrimary?: boolean;
                    }[];
                    addresses?: {
                        id: string;
                        /** @enum {string} */
                        type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                        addressLines: string[];
                        countryCode: string;
                        label?: string;
                        attentionTo?: string;
                        sublocality?: string;
                        locality?: string;
                        administrativeArea?: string;
                        postalCode?: string;
                        sortingCode?: string;
                        isInvoiceDefault?: boolean;
                    }[];
                    linkPastInvoices?: boolean;
                    legalName?: string | null;
                    identifierScheme?: string | null;
                    identifier?: string | null;
                    gstNumber?: string | null;
                    website?: string | null;
                    notes?: string | null;
                    invoiceNotes?: string | null;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @enum {string} */
                            type: "BUSINESS";
                            people: {
                                id: string;
                                displayName: string;
                                receivesInvoices: boolean;
                                /** @enum {string} */
                                status: "active" | "archived";
                                /** Format: date-time */
                                archivedAt: string | null;
                                emails: {
                                    id: string;
                                    email: string;
                                    label: string | null;
                                }[];
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        } | {
                            /** @enum {string} */
                            type: "INDIVIDUAL";
                            emails: {
                                id: string;
                                email: string;
                                label: string | null;
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        };
                        linkedInvoiceCount: number;
                    };
                };
            };
            /** @description Invalid ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient workspace role or entity permission. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Contact or entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "contacts.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    displayName: string;
                    /** @enum {string} */
                    type: "BUSINESS" | "INDIVIDUAL";
                    email?: {
                        email: string;
                        label?: string;
                    };
                    people?: {
                        receivesInvoices?: boolean;
                        id?: string;
                        email?: string;
                        label?: string;
                        displayName?: string;
                    }[];
                    phones?: {
                        id: string;
                        number: string;
                        label?: string;
                        isPrimary?: boolean;
                    }[];
                    addresses?: {
                        id: string;
                        /** @enum {string} */
                        type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                        addressLines: string[];
                        countryCode: string;
                        label?: string;
                        attentionTo?: string;
                        sublocality?: string;
                        locality?: string;
                        administrativeArea?: string;
                        postalCode?: string;
                        sortingCode?: string;
                        isInvoiceDefault?: boolean;
                    }[];
                    linkPastInvoices?: boolean;
                    legalName?: string;
                    identifierScheme?: string;
                    identifier?: string;
                    gstNumber?: string;
                    website?: string;
                    notes?: string;
                    invoiceNotes?: string;
                } | {
                    people: {
                        receivesInvoices?: boolean;
                        id?: string;
                        email?: string;
                        label?: string;
                        displayName?: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @enum {string} */
                            type: "BUSINESS";
                            people: {
                                id: string;
                                displayName: string;
                                receivesInvoices: boolean;
                                /** @enum {string} */
                                status: "active" | "archived";
                                /** Format: date-time */
                                archivedAt: string | null;
                                emails: {
                                    id: string;
                                    email: string;
                                    label: string | null;
                                }[];
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        } | {
                            /** @enum {string} */
                            type: "INDIVIDUAL";
                            emails: {
                                id: string;
                                email: string;
                                label: string | null;
                            }[];
                            id: string;
                            workspaceId: string;
                            entityId: string;
                            /** @enum {string} */
                            status: "active" | "archived";
                            displayName: string;
                            legalName: string | null;
                            identifierScheme: string | null;
                            identifier: string | null;
                            gstNumber: string | null;
                            website: string | null;
                            notes: string | null;
                            invoiceNotes: string | null;
                            organisationId: string | null;
                            receivesInvoices: boolean;
                            addresses: {
                                id: string;
                                label?: string;
                                /** @enum {string} */
                                type: "BILLING" | "DELIVERY" | "POSTAL" | "PHYSICAL" | "REMITTANCE" | "OTHER";
                                attentionTo?: string;
                                addressLines: string[];
                                sublocality?: string;
                                locality?: string;
                                administrativeArea?: string;
                                postalCode?: string;
                                sortingCode?: string;
                                countryCode: string;
                                isInvoiceDefault: boolean;
                            }[];
                            phones: {
                                id: string;
                                label?: string;
                                number: string;
                                isPrimary: boolean;
                            }[];
                            organisation: {
                                id: string;
                                displayName: string;
                            } | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            archivedAt: string | null;
                        };
                        linkedInvoiceCount: number;
                    };
                };
            };
            /** @description Invalid JSON */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient workspace role or entity permission. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "dimensions.list": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            typeKey: string;
                            enforcement: string;
                            options: {
                                id: string;
                                name: string;
                                code: string | null;
                            }[];
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description API key does not have access to this entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "files.list": {
        parameters: {
            query?: {
                /** @description Part of the file name, matched in any case */
                search?: string;
                /** @description Most files to return */
                limit?: number;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            contentType: string;
                            size: number;
                            createdAt: string;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid query parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or not accessible */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "files.upload": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /**
                     * Format: binary
                     * @description The file to upload (max 20MB). Accepted types — PDF, JPEG, PNG, GIF, WebP, CSV, plain text, Excel (XLS/XLSX), Word (DOC/DOCX), Outlook MSG.
                     */
                    file: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success: boolean;
                        file: {
                            id: string;
                            filename: string;
                            name: string;
                            contentType: string;
                            size: number;
                            createdAt: string;
                        };
                    };
                };
            };
            /** @description Bad request - validation failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error - Upload failed */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
        };
    };
    "fixedAssetTypes.list": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            depreciationMethod: string;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            assetAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            };
                            accumulatedDepreciationAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            };
                            depreciationExpenseAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            };
                            privateUseAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            } | null;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "fixedAssetTypes.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    depreciationMethod: string;
                    assetAccountId: string;
                    accumulatedDepreciationAccountId: string;
                    depreciationExpenseAccountId: string;
                    privateUseAccountId: string | null;
                    usefulLifeYears?: number | null;
                    depreciationRate?: number | null;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            depreciationMethod: string;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            assetAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            };
                            accumulatedDepreciationAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            };
                            depreciationExpenseAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            };
                            privateUseAccount: {
                                id: string;
                                code: string;
                                name: string;
                                mappedCode: string | null;
                            } | null;
                        };
                    };
                };
            };
            /** @description Bad request - validation failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "fixedAssets.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                assetId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            assetNumber: string | null;
                            description: string | null;
                            status: string;
                            purchaseDate: string | null;
                            startDate: string | null;
                            purchasePrice: number | null;
                            residualValue: number | null;
                            businessUsePercentage: number | null;
                            initialAccumulatedDepreciation: number | null;
                            depreciationMethod: string | null;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            methodParams: unknown;
                            disposalDate: string | null;
                            disposalProceeds: number | null;
                            bookValue: number | null;
                            assetType: {
                                id: string;
                                name: string;
                            } | null;
                            mostRecentDepreciationRun: {
                                year: number;
                                month: number;
                                accumulatedDepreciation: number;
                            } | null;
                            createdAt: string;
                            updatedAt: string | null;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity or asset */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Not found - Asset not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "fixedAssets.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                assetId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            deleted: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity ID in path does not match the key's entity access */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No such asset on this entity */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The asset is not a draft */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "fixedAssets.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                assetId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    dimensionOptionIds?: string[];
                    depreciationRate?: number | null;
                    purchaseDate?: string;
                    startDate?: string;
                    purchasePrice?: unknown;
                    residualValue?: unknown;
                    initialAccumulatedDepreciation?: unknown;
                    entityFixedAssetTypeId?: string | null;
                    assetNumber?: string | null;
                    description?: string | null;
                    businessUsePercentage?: number | null;
                    /** @enum {string|null} */
                    depreciationMethod?: "none" | "straight_line" | "diminishing_value" | null;
                    usefulLifeYears?: number | null;
                    immediateExpensePercentage?: number;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            assetNumber: string | null;
                            description: string | null;
                            status: string;
                            purchaseDate: string | null;
                            startDate: string | null;
                            purchasePrice: number | null;
                            residualValue: number | null;
                            businessUsePercentage: number | null;
                            initialAccumulatedDepreciation: number | null;
                            depreciationMethod: string | null;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            methodParams: unknown;
                            disposalDate: string | null;
                            disposalProceeds: number | null;
                            bookValue: number | null;
                            assetType: {
                                id: string;
                                name: string;
                            } | null;
                            mostRecentDepreciationRun: {
                                year: number;
                                month: number;
                                accumulatedDepreciation: number;
                            } | null;
                            createdAt: string;
                            updatedAt: string | null;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid body, or depreciation, business use, asset number or dimension rules failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No edit access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Fixed asset or asset type not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The asset is not a draft */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "fixedAssets.activate": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    assetIds: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            activated: {
                                assetId: string;
                                name: string;
                            }[];
                            failed: {
                                assetId: string;
                                name: string;
                                error: string;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description The body could not be read */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No access to this entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The period the activation would post into is locked */
            423: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "fixedAssets.import": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    assets: {
                        name: string;
                        description?: string;
                        usefulLifeYears?: number;
                        depreciationRate?: number | null;
                        purchaseDate?: string;
                        startDate?: string;
                        entityFixedAssetTypeId?: string | null;
                        assetNumber?: string;
                        purchasePrice?: unknown;
                        residualValue?: unknown;
                        businessUsePercentage?: number;
                        initialAccumulatedDepreciation?: unknown;
                        /** @enum {string|null} */
                        depreciationMethod?: "none" | "straight_line" | "diminishing_value" | null;
                        assetTypeName?: string;
                        accumulatedDepreciationAsAt?: string;
                        /** @enum {string} */
                        averagingMethod?: "full_month";
                    }[];
                    filename?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            totalRows: number;
                            createdCount: number;
                            results: {
                                row: number;
                                name: string;
                                assetNumber: string | null;
                                /** @enum {string} */
                                status: "error" | "created" | "exists";
                                assetId?: string;
                                errors: {
                                    field: string;
                                    message: string;
                                }[];
                                warnings: string[];
                                assetName?: string;
                                assetStatus?: string;
                                purchaseDate?: string | null;
                                startDate?: string | null;
                                purchasePrice?: number | null;
                                initialAccumulatedDepreciation?: number | null;
                                bookValue?: number | null;
                                depreciationMethod?: string | null;
                                usefulLifeYears?: number | null;
                                depreciationRate?: number | null;
                                assetType?: {
                                    id: string;
                                    name: string;
                                } | null;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description The body could not be read */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No access to this entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "fixedAssets.list": {
        parameters: {
            query?: {
                /** @description Page number (starts at 1) */
                page?: number;
                /** @description Number of items per page */
                pageSize?: number;
                /** @description Filter by asset status */
                status?: "draft" | "active" | "disposed";
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            assetNumber: string | null;
                            description: string | null;
                            status: string;
                            purchaseDate: string | null;
                            startDate: string | null;
                            purchasePrice: number | null;
                            residualValue: number | null;
                            businessUsePercentage: number | null;
                            initialAccumulatedDepreciation: number | null;
                            depreciationMethod: string | null;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            methodParams: unknown;
                            disposalDate: string | null;
                            disposalProceeds: number | null;
                            bookValue: number | null;
                            assetType: {
                                id: string;
                                name: string;
                            } | null;
                            mostRecentDepreciationRun: {
                                year: number;
                                month: number;
                                accumulatedDepreciation: number;
                            } | null;
                            createdAt: string;
                            updatedAt: string | null;
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        field?: string;
                        value?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "fixedAssets.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    entityFixedAssetTypeId: unknown;
                    purchaseDate: string;
                    startDate: string;
                    purchasePrice: unknown;
                    depreciationMethod: string;
                    assetNumber?: string;
                    description?: string;
                    costLimit?: unknown;
                    residualValue?: unknown;
                    businessUsePercentage?: number;
                    initialAccumulatedDepreciation?: unknown;
                    usefulLifeYears?: number;
                    depreciationRate?: number | null;
                    immediateExpensePercentage?: number;
                    dimensionOptionIds?: string[];
                    /** @enum {string} */
                    status: "active";
                } | {
                    name: string;
                    entityFixedAssetTypeId?: string | null;
                    assetNumber?: string;
                    description?: string;
                    purchaseDate?: string;
                    startDate?: string;
                    purchasePrice?: unknown;
                    costLimit?: unknown;
                    residualValue?: unknown;
                    businessUsePercentage?: number;
                    initialAccumulatedDepreciation?: unknown;
                    depreciationMethod?: string | null;
                    usefulLifeYears?: number;
                    depreciationRate?: number | null;
                    immediateExpensePercentage?: number;
                    dimensionOptionIds?: string[];
                    /** @enum {string} */
                    status?: "draft";
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            assetNumber: string | null;
                            description: string | null;
                            status: string;
                            purchaseDate: string | null;
                            startDate: string | null;
                            purchasePrice: number | null;
                            residualValue: number | null;
                            businessUsePercentage: number | null;
                            initialAccumulatedDepreciation: number | null;
                            depreciationMethod: string | null;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            methodParams: unknown;
                            disposalDate: string | null;
                            disposalProceeds: number | null;
                            bookValue: number | null;
                            assetType: {
                                id: string;
                                name: string;
                            } | null;
                            mostRecentDepreciationRun: {
                                year: number;
                                month: number;
                                accumulatedDepreciation: number;
                            } | null;
                            createdAt: string;
                            updatedAt: string | null;
                        };
                    };
                };
            };
            /** @description Bad request - validation failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        errors?: {
                            field?: string;
                            message?: string;
                        }[];
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Asset type not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description A journal the asset would post is dated in the entity's locked period (ACCOUNTING_PERIOD_LOCKED) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "generalLedger.byAccount": {
        parameters: {
            query?: {
                /** @description Period preset for date range filtering */
                periodType?: "custom" | "this-month" | "last-month" | "this-quarter" | "last-quarter" | "this-financial-year" | "last-financial-year" | "month-to-date" | "quarter-to-date" | "year-to-date";
                /** @description Start date. Required when periodType is `custom`. */
                startDate?: string;
                /** @description End date. Required when periodType is `custom`. */
                endDate?: string;
                /** @description Comma-separated list of entity account IDs to filter by */
                accountIds?: string[];
                /** @description Include voided journals (default false) */
                includeVoided?: boolean;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            periodDescription: string;
                            startDate: string;
                            endDate: string;
                            generatedAt: string;
                            currency: string;
                        };
                        accounts: {
                            accountId: string;
                            accountCode: string;
                            accountMappedCode: string | null;
                            accountName: string;
                            accountType: string;
                            accountSubtype: string;
                            beginningBalance: string;
                            endingBalance: string;
                            totalDebits: string;
                            totalCredits: string;
                            netMovement: string;
                            entries: {
                                id: string;
                                journalId: string;
                                logicalJournalId: string;
                                date: string;
                                narration: string;
                                description: string;
                                lineType: string;
                                parentId: string | null;
                                source: string;
                                journalStatus: string;
                                debit: string;
                                credit: string;
                                net: string;
                                gross: string;
                                runningBalance: string;
                                gstAmount: string;
                                taxRate?: {
                                    id: string;
                                    name: string;
                                    rate: string;
                                };
                                bankTransaction?: {
                                    id: string;
                                    date: string;
                                    amount: string;
                                    type: string;
                                    description: string;
                                    particulars?: string;
                                    code?: string;
                                    merchant?: {
                                        id: string;
                                        name: string;
                                        provider?: string;
                                        identifier?: string;
                                    };
                                    category?: {
                                        id: string;
                                        name: string;
                                        groupName?: string;
                                        provider?: string;
                                    };
                                    bankAccount: {
                                        name: string;
                                        accountNumber?: string;
                                        institution?: string;
                                    };
                                };
                            }[];
                        }[];
                        totals: {
                            totalDebits: string;
                            totalCredits: string;
                            netMovement: string;
                        };
                    };
                };
            };
            /** @description Bad request - invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "generalLedger.byTransaction": {
        parameters: {
            query?: {
                /** @description Period preset for date range filtering */
                periodType?: "custom" | "this-month" | "last-month" | "this-quarter" | "last-quarter" | "this-financial-year" | "last-financial-year" | "month-to-date" | "quarter-to-date" | "year-to-date";
                /** @description Start date. Required when periodType is `custom`. */
                startDate?: string;
                /** @description End date. Required when periodType is `custom`. */
                endDate?: string;
                /** @description Comma-separated list of entity account IDs to filter by */
                accountIds?: string[];
                /** @description Include voided journals (default false) */
                includeVoided?: boolean;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            periodDescription: string;
                            startDate: string;
                            endDate: string;
                            generatedAt: string;
                            currency: string;
                        };
                        entries: {
                            account: {
                                accountId: string;
                                accountCode: string;
                                accountMappedCode: string | null;
                                accountName: string;
                                accountType: string;
                                accountSubtype: string;
                            };
                            id: string;
                            journalId: string;
                            logicalJournalId: string;
                            date: string;
                            narration: string;
                            description: string;
                            lineType: string;
                            parentId: string | null;
                            source: string;
                            journalStatus: string;
                            debit: string;
                            credit: string;
                            net: string;
                            gross: string;
                            runningBalance: string;
                            gstAmount: string;
                            taxRate?: {
                                id: string;
                                name: string;
                                rate: string;
                            };
                            bankTransaction?: {
                                id: string;
                                date: string;
                                amount: string;
                                type: string;
                                description: string;
                                particulars?: string;
                                code?: string;
                                merchant?: {
                                    id: string;
                                    name: string;
                                    provider?: string;
                                    identifier?: string;
                                };
                                category?: {
                                    id: string;
                                    name: string;
                                    groupName?: string;
                                    provider?: string;
                                };
                                bankAccount: {
                                    name: string;
                                    accountNumber?: string;
                                    institution?: string;
                                };
                            };
                        }[];
                        totals: {
                            totalDebits: string;
                            totalCredits: string;
                            netMovement: string;
                        };
                    };
                };
            };
            /** @description Bad request - invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "gstReturns.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                gstReturnId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @enum {string} */
                            amountsSource: "finalised" | "calculated";
                            totalSalesAndIncome: number | null;
                            zeroRatedSupplies: number | null;
                            netGstSalesAndIncome: number | null;
                            totalGstSalesAndIncome: number | null;
                            debitAdjustments: number | null;
                            lateClaimsAmount: number | null;
                            /** @enum {string|null} */
                            lateClaimsType: "sales" | "purchases" | null;
                            totalDebitAdjustments: number | null;
                            totalGstCollected: number | null;
                            totalPurchasesAndExpenses: number | null;
                            totalGstCreditsOnPurchasesAndExpenses: number | null;
                            creditAdjustments: number | null;
                            totalCreditAdjustments: number | null;
                            totalGstCredit: number | null;
                            id: string;
                            entityId: string;
                            name: string;
                            description: string;
                            /** @enum {string} */
                            status: "rejected" | "completed" | "draft" | "finalised" | "filed" | "filed_externally" | "accepted" | "awaiting_payment";
                            dateFrom: string;
                            dateTo: string;
                            dueDate: string;
                            isOverdue: boolean;
                            netGstPosition: number | null;
                            unreconciledTransactionCount: number;
                            hasAmendment: boolean;
                            finalisedAt: string | null;
                            irdFiledAt: string | null;
                            updatedAt: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Malformed GST return id */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Unauthorized - invalid or missing credentials */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description No such GST return for this entity */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
        };
    };
    "gstReturns.listForEntity": {
        parameters: {
            query?: {
                /**
                 * @description Return only GST returns in these lifecycle statuses. Repeatable, and
                 *     a comma-separated list means the same thing — `?status=draft&status=filed`
                 *     and `?status=draft,filed` are equivalent. Omit for every status;
                 *     nothing is filtered out by default, so completed returns appear
                 *     alongside outstanding ones. To see only live work, list the seven
                 *     statuses other than `completed`.
                 */
                status?: string[];
                /** @description Return only GST returns whose period ends on or after this NZ date */
                dateFrom?: string;
                /** @description Return only GST returns whose period starts on or before this NZ date */
                dateTo?: string;
                /** @description Return only GST returns due on or after this NZ date */
                dueAfter?: string;
                /** @description Return only GST returns due on or before this NZ date */
                dueBefore?: string;
                /** @description Include draft returns whose period has not started yet (default false) */
                includeFutureDrafts?: "true" | "false";
                /** @description Page number (default 1) */
                page?: number;
                /** @description Items per page (default 100) */
                pageSize?: number;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            name: string;
                            description: string;
                            /** @enum {string} */
                            status: "rejected" | "completed" | "draft" | "finalised" | "filed" | "filed_externally" | "accepted" | "awaiting_payment";
                            dateFrom: string;
                            dateTo: string;
                            dueDate: string;
                            isOverdue: boolean;
                            netGstPosition: number | null;
                            unreconciledTransactionCount: number;
                            hasAmendment: boolean;
                            finalisedAt: string | null;
                            irdFiledAt: string | null;
                            updatedAt: string;
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Invalid query parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Unauthorized - invalid or missing credentials */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Entity not found or not accessible with these credentials */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
        };
    };
    "invoices.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                invoiceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            fileId: string | null;
                            invoiceNumber: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            /** Format: date-time */
                            sentAt: string | null;
                            contactId: string | null;
                            recipientEmails: string[];
                            recipientName: string;
                            recipientEmail: string | null;
                            recipientAddress: string | null;
                            bankAccountId: string | null;
                            bankAccountName: string | null;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            currency: string;
                            amountDue: number | null;
                            notes: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                entityAccountId: string | null;
                                amount: number;
                                taxAmount: number;
                                position: number;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid invoice ID. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invoice, entity, or workspace not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "invoices.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                invoiceId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                    };
                };
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invoice or entity not found or inaccessible. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Only drafts can be deleted (INVOICE_NOT_DELETABLE). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected draft deletion failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "invoices.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                invoiceId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    status: "FINALISED";
                    invoiceNumber?: string;
                } | {
                    /** @enum {string} */
                    status: "DRAFT";
                } | {
                    /** @enum {string} */
                    status: "VOIDED";
                    unmatchPayments?: boolean;
                } | {
                    bankAccountId?: string | null;
                    notes?: string | null;
                    contactId?: string | null;
                    /** @enum {string} */
                    taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    bankAccountName?: string | null;
                    invoiceNumber?: string | null;
                    recipientName?: string;
                    recipientEmail?: string | null;
                    recipientAddress?: string | null;
                    recipientEmails?: string[];
                    issueDate?: string;
                    dueDate?: string | null;
                    lines?: {
                        description: string;
                        taxRateCode: string;
                        quantity: string;
                        unitPrice: string;
                        entityAccountId?: string | null;
                        taxRate?: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            fileId: string | null;
                            invoiceNumber: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            /** Format: date-time */
                            sentAt: string | null;
                            contactId: string | null;
                            recipientEmails: string[];
                            recipientName: string;
                            recipientEmail: string | null;
                            recipientAddress: string | null;
                            bankAccountId: string | null;
                            bankAccountName: string | null;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            currency: string;
                            amountDue: number | null;
                            notes: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                entityAccountId: string | null;
                                amount: number;
                                taxAmount: number;
                                position: number;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid input (VALIDATION_ERROR) or incomplete invoice with issues (INVOICE_INCOMPLETE). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invoice or entity not found or inaccessible. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Lifecycle/payment refusal (INVOICE_NOT_EDITABLE), stale confirmed number (INVOICE_NUMBER_CHANGED), or locked period (ACCOUNTING_PERIOD_LOCKED). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected invoice update failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "invoices.createDraft": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    taxMode: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    issueDate: string;
                    bankAccountId?: string | null;
                    notes?: string | null;
                    contactId?: string | null;
                    bankAccountName?: string | null;
                    invoiceNumber?: string;
                    recipientName?: string;
                    recipientEmail?: string | null;
                    recipientAddress?: string | null;
                    recipientEmails?: string[];
                    dueDate?: string | null;
                    lines?: {
                        description: string;
                        taxRateCode: string;
                        quantity: string;
                        unitPrice: string;
                        entityAccountId?: string | null;
                        taxRate?: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            fileId: string | null;
                            invoiceNumber: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            /** Format: date-time */
                            sentAt: string | null;
                            contactId: string | null;
                            recipientEmails: string[];
                            recipientName: string;
                            recipientEmail: string | null;
                            recipientAddress: string | null;
                            bankAccountId: string | null;
                            bankAccountName: string | null;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            currency: string;
                            amountDue: number | null;
                            notes: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                entityAccountId: string | null;
                                amount: number;
                                taxAmount: number;
                                position: number;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid JSON, dates, decimals or fields (VALIDATION_ERROR). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Staff access required or token entity mismatch. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or inaccessible. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected draft creation failure. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "invoices.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    taxMode: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    issueDate: string;
                    recipientName: string;
                    lines: {
                        description: string;
                        quantity: string;
                        unitPrice: string;
                        taxRateCode: string;
                        entityAccountId: string;
                        taxRate?: string;
                    }[];
                    bankAccountId?: string | null;
                    notes?: string | null;
                    contactId?: string | null;
                    dueDate?: string | null;
                    bankAccountName?: string | null;
                    invoiceNumber?: string;
                    recipientEmail?: string | null;
                    recipientAddress?: string | null;
                    recipientEmails?: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            fileId: string | null;
                            invoiceNumber: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            /** Format: date-time */
                            sentAt: string | null;
                            contactId: string | null;
                            recipientEmails: string[];
                            recipientName: string;
                            recipientEmail: string | null;
                            recipientAddress: string | null;
                            bankAccountId: string | null;
                            bankAccountName: string | null;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            currency: string;
                            amountDue: number | null;
                            notes: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                entityAccountId: string | null;
                                amount: number;
                                taxAmount: number;
                                position: number;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid request or invoice input, or system account setup is missing or invalid (SYSTEM_ACCOUNT_VALIDATION). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity or workspace not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The invoice can't be finalised, for example it has no contact, or it is dated in the entity's locked period (ACCOUNTING_PERIOD_LOCKED). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invoice creation failed. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "journals.attachFiles": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                journalId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    fileIds: string[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                        attachments: {
                            id: string;
                            fileId: string;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                    };
                };
            };
            /** @description Bad request - validation failed or files not found */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        details?: Record<string, never>[];
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Not found - Journal not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
        };
    };
    "journals.void": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                journalId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        originalJournal: {
                            id: string;
                            status: string;
                            /** Format: date-time */
                            voidedAt: string | null;
                            voidedBy: string | null;
                        };
                        reversalJournal: {
                            id: string;
                            status: string;
                            /** Format: date-time */
                            postedAt: string;
                            postedBy: string;
                            voidedJournalId: string;
                        };
                        /** Format: date-time */
                        voidedAt: string;
                    };
                };
            };
            /** @description Journal is not in a voidable state */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Journal not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The journal is dated in the entity's locked period (ACCOUNTING_PERIOD_LOCKED) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "journals.createBulk": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    autoPost: boolean;
                    journals: {
                        date: string;
                        narration: string;
                        lines: {
                            entityAccountCode?: string;
                            entityAccountName?: string;
                            taxRateName?: string;
                            description?: string;
                            credit?: string | number;
                            debit?: string | number;
                            taxRateId?: string;
                            dimensionOptionIds?: string[];
                        }[];
                        /** @enum {string} */
                        taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                        fileIds?: string[];
                    }[];
                    idempotencyKey?: string;
                    includeLines?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        replayed: boolean;
                        data: {
                            id: string;
                            logicalJournalId: string | null;
                            narration: string | null;
                            /** Format: date-time */
                            date: string;
                            status: string;
                            lines?: {
                                id: string;
                                journalId: string;
                                parentId: string | null;
                                entityAccountId: string;
                                lineNumber: number;
                                type: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                credit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debit: string;
                                taxRateId: string | null;
                                entityAccount: {
                                    id: string;
                                    code: string;
                                    name: string;
                                };
                                taxRate: {
                                    id: string;
                                    code: string;
                                    name: string;
                                    description: string | null;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    rate: string;
                                } | null;
                            }[];
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        replayed: boolean;
                        data: {
                            id: string;
                            logicalJournalId: string | null;
                            narration: string | null;
                            /** Format: date-time */
                            date: string;
                            status: string;
                            lines?: {
                                id: string;
                                journalId: string;
                                parentId: string | null;
                                entityAccountId: string;
                                lineNumber: number;
                                type: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                credit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debit: string;
                                taxRateId: string | null;
                                entityAccount: {
                                    id: string;
                                    code: string;
                                    name: string;
                                };
                                taxRate: {
                                    id: string;
                                    code: string;
                                    name: string;
                                    description: string | null;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    rate: string;
                                } | null;
                            }[];
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description The request is malformed, or a taxed journal needs a GST account the entity lacks (SYSTEM_ACCOUNT_VALIDATION). Nothing was recorded. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Not found - Entity not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description This idempotency key was already used for different journals (IDEMPOTENCY_KEY_REUSED), or a journal is dated in the entity's locked period (ACCOUNTING_PERIOD_LOCKED) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description One or more journals can't be recorded (JOURNALS_REJECTED); `details.problems` lists each with its index. Nothing was recorded. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        details?: {
                            problems?: {
                                index?: number;
                                message?: string;
                            }[];
                        };
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "journals.list": {
        parameters: {
            query?: {
                /** @description Page number (starts at 1) */
                page?: number;
                /** @description Number of items per page */
                pageSize?: number;
                /** @description Start date for filtering journals (ISO 8601 format) */
                dateFrom?: string;
                /** @description End date for filtering journals (ISO 8601 format) */
                dateTo?: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            logicalJournalId: string | null;
                            /** Format: date-time */
                            postedAt: string | null;
                            postedBy: string | null;
                            poster?: {
                                id: string;
                                email: string;
                                name: string | null;
                                tradingName: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            } | null;
                            lines: {
                                id: string;
                                journalId: string;
                                parentId: string | null;
                                entityAccountId: string;
                                lineNumber: number;
                                type: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                credit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debit: string;
                                taxRateId: string | null;
                                entityAccount: {
                                    id: string;
                                    code: string;
                                    name: string;
                                };
                                taxRate: {
                                    id: string;
                                    code: string;
                                    name: string;
                                    description: string | null;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    rate: string;
                                } | null;
                            }[];
                            id: string;
                            narration: string;
                            /** Format: date-time */
                            date: string;
                            status: string;
                            type: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            reconciliations?: {
                                bankTransaction: {
                                    id: string;
                                    description: string;
                                    merchant: {
                                        id: string;
                                        name: string;
                                    } | null;
                                };
                            }[];
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        field?: string;
                        value?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "journals.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    narration: string;
                    date: string;
                    lines: {
                        entityAccountCode?: string;
                        entityAccountName?: string;
                        taxRateName?: string;
                        description?: string;
                        credit?: string | number;
                        debit?: string | number;
                        taxRateId?: string;
                        dimensionOptionIds?: string[];
                    }[];
                    editReason?: string;
                    /** @enum {string} */
                    taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    fileIds?: string[];
                    autoPost?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        logicalJournalId: string | null;
                        /** Format: date-time */
                        postedAt: string | null;
                        postedBy: string | null;
                        poster?: {
                            id: string;
                            email: string;
                            name: string | null;
                            tradingName: string | null;
                            /** Format: date-time */
                            createdAt: string;
                        } | null;
                        lines: {
                            id: string;
                            journalId: string;
                            parentId: string | null;
                            entityAccountId: string;
                            lineNumber: number;
                            type: string;
                            description: string | null;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            credit: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            debit: string;
                            taxRateId: string | null;
                            entityAccount: {
                                id: string;
                                code: string;
                                name: string;
                            };
                            taxRate: {
                                id: string;
                                code: string;
                                name: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                rate: string;
                            } | null;
                        }[];
                        id: string;
                        narration: string;
                        /** Format: date-time */
                        date: string;
                        status: string;
                        type: string;
                        /** Format: date-time */
                        createdAt: string;
                        /** Format: date-time */
                        updatedAt: string;
                        reconciliations?: {
                            bankTransaction: {
                                id: string;
                                description: string;
                                merchant: {
                                    id: string;
                                    name: string;
                                } | null;
                            };
                        }[];
                    };
                };
            };
            /** @description Bad request - validation failed, invalid account codes, an unbalanced journal, or missing/invalid system account setup (SYSTEM_ACCOUNT_VALIDATION). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        details?: Record<string, never>[];
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Not found - Entity not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description The journal is dated in the entity's locked period (ACCOUNTING_PERIOD_LOCKED) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
        };
    };
    "ledger.list": {
        parameters: {
            query?: {
                /** @description Page number (starts at 1) */
                page?: number;
                /** @description Number of items per page */
                pageSize?: number;
                /** @description Start date for filtering ledger entries (ISO 8601 format YYYY-MM-DD, interpreted in NZ timezone) */
                dateFrom?: string;
                /** @description End date for filtering ledger entries (ISO 8601 format YYYY-MM-DD, interpreted in NZ timezone) */
                dateTo?: string;
                /** @description Comma-separated list of entity account IDs to filter by */
                accountIds?: string[];
                /** @description Filter by journal ID to get all ledger entries for a specific journal */
                journalId?: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            narration: string;
                            journalType: string;
                            bankTransactionId: string | null;
                            gst: string;
                            id: string;
                            description: string | null;
                            /** Format: date-time */
                            updatedAt: string;
                            /** Format: date-time */
                            createdAt: string;
                            parentId: string | null;
                            journalId: string;
                            entityAccountId: string;
                            taxRateId: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            credit: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            debit: string;
                            entityAccount: {
                                id: string;
                                name: string;
                                code: string;
                            };
                            taxRate: {
                                id: string;
                                name: string;
                                description: string | null;
                                code: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                rate: string;
                            };
                            accountVersion: number | null;
                            lineNumber: number;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            sumAccountCredits: string | null;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            sumAccountDebits: string | null;
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Bad request - invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        field?: string;
                        value?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "reportCategories.list": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            country: string;
                            legacyDefaults?: {
                                globalAccountId: string;
                                code: string;
                                groupKey: string;
                                categoryKey: string | null;
                            }[];
                            xeroReportMappings?: {
                                [key: string]: {
                                    groupKey: string;
                                    categoryKey: string | null;
                                };
                            };
                            groups: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                                description: string | null;
                                parentId: string | null;
                                sortOrder: number;
                                isHeading: boolean;
                                isAssignable: boolean;
                                allowGroupOnly: boolean;
                            }[];
                            categories: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                description: string;
                                codingGuidance: string | null;
                                defaultGroupId: string;
                                allowedGroupIds: string[];
                            }[];
                            reportingInputsEnabled: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid entity ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Missing or invalid bearer authentication */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bearer token is pinned to another entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected failure loading the taxonomy */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Permission service temporarily unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "reports.balanceSheet": {
        parameters: {
            query?: {
                /** @description As-of date for the report. Defaults to today. */
                asOfDate?: string;
                /** @description Include accounts with zero balances */
                includeZeroBalances?: "true" | "false";
                /** @description Whether to include comparison columns */
                comparison?: "none" | "periods";
                /** @description Type of comparison period */
                comparisonType?: "year" | "month";
                /** @description Number of comparison periods (1-12) */
                comparisonPeriods?: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            generatedAt: string;
                            currency: string;
                            /** @enum {string} */
                            reportType: "balance-sheet";
                            asOfDate: string;
                        };
                        sections: {
                            assets: {
                                /** @enum {string} */
                                type: "Equity" | "Assets" | "Liabilities";
                                name: string;
                                groups: {
                                    type: string;
                                    name: string;
                                    accounts: {
                                        accountId: string;
                                        accountCode: string;
                                        accountName: string;
                                        /** @enum {string} */
                                        accountType: "Equity" | "Asset" | "Liability";
                                        accountSubtype: string;
                                        /** @enum {string} */
                                        earningsType?: "retained" | "current-year";
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalCredit: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalDebit: string;
                                    }[];
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    subtotal: string;
                                }[];
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                total: string;
                            };
                            liabilities: {
                                /** @enum {string} */
                                type: "Equity" | "Assets" | "Liabilities";
                                name: string;
                                groups: {
                                    type: string;
                                    name: string;
                                    accounts: {
                                        accountId: string;
                                        accountCode: string;
                                        accountName: string;
                                        /** @enum {string} */
                                        accountType: "Equity" | "Asset" | "Liability";
                                        accountSubtype: string;
                                        /** @enum {string} */
                                        earningsType?: "retained" | "current-year";
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalCredit: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalDebit: string;
                                    }[];
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    subtotal: string;
                                }[];
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                total: string;
                            };
                            equity: {
                                /** @enum {string} */
                                type: "Equity" | "Assets" | "Liabilities";
                                name: string;
                                groups: {
                                    type: string;
                                    name: string;
                                    accounts: {
                                        accountId: string;
                                        accountCode: string;
                                        accountName: string;
                                        /** @enum {string} */
                                        accountType: "Equity" | "Asset" | "Liability";
                                        accountSubtype: string;
                                        /** @enum {string} */
                                        earningsType?: "retained" | "current-year";
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalCredit: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalDebit: string;
                                    }[];
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    subtotal: string;
                                }[];
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                total: string;
                            };
                        };
                        totals: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalAssets: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalLiabilities: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalEquity: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            netAssets: string;
                            isBalanced: boolean;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            variance: string;
                        };
                        earningsBreakdown?: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            currentYearEarnings: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            retainedEarnings: string;
                        };
                    } | {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            generatedAt: string;
                            currency: string;
                            /** @enum {string} */
                            reportType: "balance-sheet-comparison";
                            asOfDate: string;
                            comparisonPeriods: string[];
                            comparisonPeriodDates?: string[];
                            comparisonType: string;
                        };
                        sections: {
                            assets: {
                                /** @enum {string} */
                                type: "Equity" | "Assets" | "Liabilities";
                                name: string;
                                groups: {
                                    type: string;
                                    name: string;
                                    accounts: {
                                        comparisonPeriods: {
                                            [key: string]: {
                                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                                balance: string;
                                            };
                                        };
                                        accountId: string;
                                        accountCode: string;
                                        accountName: string;
                                        /** @enum {string} */
                                        accountType: "Equity" | "Asset" | "Liability";
                                        accountSubtype: string;
                                        /** @enum {string} */
                                        earningsType?: "retained" | "current-year";
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalCredit: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalDebit: string;
                                    }[];
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    subtotal: string;
                                    comparisonSubtotals: {
                                        [key: string]: string;
                                    };
                                }[];
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                total: string;
                                comparisonTotals: {
                                    [key: string]: string;
                                };
                            };
                            liabilities: {
                                /** @enum {string} */
                                type: "Equity" | "Assets" | "Liabilities";
                                name: string;
                                groups: {
                                    type: string;
                                    name: string;
                                    accounts: {
                                        comparisonPeriods: {
                                            [key: string]: {
                                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                                balance: string;
                                            };
                                        };
                                        accountId: string;
                                        accountCode: string;
                                        accountName: string;
                                        /** @enum {string} */
                                        accountType: "Equity" | "Asset" | "Liability";
                                        accountSubtype: string;
                                        /** @enum {string} */
                                        earningsType?: "retained" | "current-year";
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalCredit: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalDebit: string;
                                    }[];
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    subtotal: string;
                                    comparisonSubtotals: {
                                        [key: string]: string;
                                    };
                                }[];
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                total: string;
                                comparisonTotals: {
                                    [key: string]: string;
                                };
                            };
                            equity: {
                                /** @enum {string} */
                                type: "Equity" | "Assets" | "Liabilities";
                                name: string;
                                groups: {
                                    type: string;
                                    name: string;
                                    accounts: {
                                        comparisonPeriods: {
                                            [key: string]: {
                                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                                balance: string;
                                            };
                                        };
                                        accountId: string;
                                        accountCode: string;
                                        accountName: string;
                                        /** @enum {string} */
                                        accountType: "Equity" | "Asset" | "Liability";
                                        accountSubtype: string;
                                        /** @enum {string} */
                                        earningsType?: "retained" | "current-year";
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalCredit: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        totalDebit: string;
                                    }[];
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    subtotal: string;
                                    comparisonSubtotals: {
                                        [key: string]: string;
                                    };
                                }[];
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                total: string;
                                comparisonTotals: {
                                    [key: string]: string;
                                };
                            };
                        };
                        totals: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalAssets: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalLiabilities: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalEquity: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            netAssets: string;
                            isBalanced: boolean;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            variance: string;
                        };
                        comparisonTotals: {
                            [key: string]: {
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalAssets: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalLiabilities: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalEquity: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                netAssets: string;
                                isBalanced: boolean;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                variance: string;
                            };
                        };
                        earningsBreakdown?: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            currentYearEarnings: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            retainedEarnings: string;
                            comparisonEarnings: {
                                [key: string]: {
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    currentYearEarnings: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    retainedEarnings: string;
                                };
                            };
                        };
                    };
                };
            };
            /** @description Bad request - invalid query parameters or missing/invalid system account setup (SYSTEM_ACCOUNT_VALIDATION). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "reports.currentAccounts": {
        parameters: {
            query?: {
                /** @description Period type for the report. Matches the presets available in the Prosaic UI. Relative periods (this-month, this-quarter, etc.) are resolved to full NZ calendar periods, so omit startDate/endDate when using them. Use custom to supply explicit startDate and endDate. */
                periodType?: "custom" | "this-month" | "last-month" | "this-quarter" | "last-quarter" | "this-financial-year" | "last-financial-year";
                /** @description Start date for custom period. Required when periodType is `custom`. */
                startDate?: string;
                /** @description End date for custom period. Required when periodType is `custom`. */
                endDate?: string;
                /** @description Whether to include comparison columns */
                comparison?: "none" | "periods";
                /** @description Granularity of each comparison period. For UI-consistent results, pair month with this-month/last-month, quarter with this-quarter/last-quarter, and year with the financial-year periods. */
                comparisonType?: "custom" | "year" | "month" | "quarter";
                /** @description Number of comparison periods (1-12) */
                comparisonPeriods?: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            entityType: string;
                            generatedAt: string;
                            currency: string;
                            reportType: string;
                            startDate: string;
                            endDate: string;
                            periodDescription: string;
                            reportTitle: string;
                            comparisonPeriods?: string[];
                            comparisonPeriodRanges?: {
                                label: string;
                                startDate: string;
                                endDate: string;
                            }[];
                        };
                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                        openingBalance: string;
                        openingBalanceComparison?: {
                            [key: string]: string;
                        };
                        increases: {
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                amount: string;
                                comparisonPeriods?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        amount: string;
                                    };
                                };
                            }[];
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            total: string;
                            comparisonTotals?: {
                                [key: string]: string;
                            };
                        };
                        decreases: {
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                amount: string;
                                comparisonPeriods?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        amount: string;
                                    };
                                };
                            }[];
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            total: string;
                            comparisonTotals?: {
                                [key: string]: string;
                            };
                        };
                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                        closingBalance: string;
                        closingBalanceComparison?: {
                            [key: string]: string;
                        };
                    };
                };
            };
            /** @description Bad request - invalid query parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "reports.depreciationSchedule": {
        parameters: {
            query: {
                /** @description Start date for the schedule. */
                startDate: string;
                /** @description End date for the schedule. */
                endDate: string;
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            currency: string;
                            countryCode?: string;
                            startDate: string;
                            endDate: string;
                            generatedAt: string;
                            periodDescription: string;
                        };
                        assets: {
                            assetId: string;
                            name: string;
                            assetTypeName: string | null;
                            costAccountName: string | null;
                            expenseAccountName: string | null;
                            method: string;
                            rate: number | null;
                            privateUsePercentage: number;
                            purchaseDate: string | null;
                            cost: number;
                            openingValue: number;
                            purchases: number;
                            disposals: number;
                            depreciation: number;
                            investmentBoost?: number;
                            accumulatedDepreciation: number;
                            closingValue: number;
                            privateUseAmount: number;
                        }[];
                        totals: {
                            cost: number;
                            openingValue: number;
                            purchases: number;
                            disposals: number;
                            depreciation: number;
                            investmentBoost?: number;
                            accumulatedDepreciation: number;
                            closingValue: number;
                            privateUseAmount: number;
                        };
                    };
                };
            };
            /** @description Bad request - invalid or missing query parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "reports.profitLoss": {
        parameters: {
            query?: {
                /** @description Period type for the report. Matches the presets available in the Prosaic UI. Relative periods (this-month, this-quarter, etc.) are resolved to full NZ calendar periods, so omit startDate/endDate when using them. Use custom to supply explicit startDate and endDate. */
                periodType?: "custom" | "this-month" | "last-month" | "this-quarter" | "last-quarter" | "this-financial-year" | "last-financial-year";
                /** @description Start date for custom period. Required when periodType is `custom`. */
                startDate?: string;
                /** @description End date for custom period. Required when periodType is `custom`. */
                endDate?: string;
                /** @description Whether to include comparison columns */
                comparison?: "none" | "periods";
                /** @description Granularity of each comparison period. For UI-consistent results, pair month with this-month/last-month, quarter with this-quarter/last-quarter, and year with the financial-year periods. */
                comparisonType?: "custom" | "year" | "month" | "quarter";
                /** @description Number of comparison periods (1-12) */
                comparisonPeriods?: string;
                /** @description Include accounts with zero balances */
                includeZeroBalances?: "true" | "false";
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            generatedAt: string;
                            currency: string;
                            /** @enum {string} */
                            reportType: "profit-loss";
                            startDate: string;
                            endDate: string;
                            periodDescription: string;
                            comparisonPeriods?: string[];
                            comparisonPeriodRanges?: {
                                label: string;
                                startDate: string;
                                endDate: string;
                            }[];
                        };
                        tradingIncome: {
                            header: string;
                            totalLabel: string;
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @enum {string} */
                                accountType: "Revenue" | "Expense";
                                accountSubtype: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                balance: string;
                                comparisonPeriods?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                                segments?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                            }[];
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            total: string;
                            comparisonTotals: {
                                [key: string]: string;
                            };
                            segmentTotals?: {
                                [key: string]: string;
                            };
                        };
                        costOfSales: {
                            header: string;
                            totalLabel: string;
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @enum {string} */
                                accountType: "Revenue" | "Expense";
                                accountSubtype: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                balance: string;
                                comparisonPeriods?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                                segments?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                            }[];
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            total: string;
                            comparisonTotals: {
                                [key: string]: string;
                            };
                            segmentTotals?: {
                                [key: string]: string;
                            };
                        };
                        otherIncome: {
                            header: string;
                            totalLabel: string;
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @enum {string} */
                                accountType: "Revenue" | "Expense";
                                accountSubtype: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                balance: string;
                                comparisonPeriods?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                                segments?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                            }[];
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            total: string;
                            comparisonTotals: {
                                [key: string]: string;
                            };
                            segmentTotals?: {
                                [key: string]: string;
                            };
                        };
                        operatingExpenses: {
                            header: string;
                            totalLabel: string;
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @enum {string} */
                                accountType: "Revenue" | "Expense";
                                accountSubtype: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                balance: string;
                                comparisonPeriods?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                                segments?: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        balance: string;
                                    };
                                };
                            }[];
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            total: string;
                            comparisonTotals: {
                                [key: string]: string;
                            };
                            segmentTotals?: {
                                [key: string]: string;
                            };
                        };
                        hasTradingSection: boolean;
                        totals: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            grossProfit: string;
                            grossProfitComparison: {
                                [key: string]: string;
                            };
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            netProfit: string;
                            netProfitComparison: {
                                [key: string]: string;
                            };
                        };
                        segmentColumns?: {
                            key: string;
                            label: string;
                            isArchived: boolean;
                            dimensionId?: string;
                            dimensionName?: string;
                        }[];
                    };
                };
            };
            /** @description Bad request - invalid query parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entities.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            jobId: string;
                            message: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Token does not allow this mutation */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Deletion is already in progress */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entities.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    conversionDate?: string | null;
                    gstFilingStartDate?: string;
                    industryCode?: string;
                    nzbn?: string;
                    autoCreateGstReturns?: boolean;
                    areGstReportsAutomated?: boolean;
                    isGstRegistered?: boolean;
                    gstNumber?: string;
                    /** @enum {string} */
                    gstPeriod?: "2" | "1" | "3" | "6" | "12";
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            type: string;
                            currentTemplateId: string | null;
                            defaultTaxAccountId: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            isGstRegistered: boolean | null;
                            gstNumber: string | null;
                            autoCreateGstReturns: boolean | null;
                            areGstReportsAutomated: boolean | null;
                            industryCode: string | null;
                            nzbn: string | null;
                            settingsUrl: string;
                            gstPeriodMonths: number | null;
                            gstBasis: string | null;
                            financialYearStartMonth: number;
                            conversionDate: string | null;
                            gstFilingStartDate: string | null;
                            currency: string;
                            bankAccounts: {
                                id: string;
                                entityId: string | null;
                                externalId: string;
                                name: string;
                                alias: string | null;
                                institution: string | null;
                                accountNumber: string | null;
                                logoUrl: string | null;
                                type: string;
                                sourceType: string | null;
                                entityAccount: {
                                    id: string;
                                    updatedAt?: string;
                                    reportCategoryReviewedAt?: string | null;
                                    reportCategoryReviewVersion?: number;
                                    code: string;
                                    name: string;
                                    type: string;
                                    subtype: string;
                                    reportGroup: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                        accountType: string;
                                    } | null;
                                    reportCategory: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                    } | null;
                                    taxCode: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    isSystem: boolean;
                                    systemRole?: string | null;
                                    parentId?: string | null;
                                    isExcluded?: boolean;
                                    isIncluded?: boolean;
                                    /** @enum {string} */
                                    source?: "template" | "overridden" | "custom";
                                } | null;
                            }[];
                            clients: {
                                id: string;
                                email: string;
                                name: string | null;
                                tradingName: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            }[];
                            taxRates: {
                                id: string;
                                code: string;
                                name: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                rate: string;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication required */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Token does not allow this mutation */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Concurrent entity edit or GST filing settings conflict with a finalised return */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "transactions.reconcile": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                transactionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    narration?: string;
                    /** @enum {string} */
                    taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                    fileIds?: string[];
                    assignment?: {
                        code: string;
                        name: string;
                        taxCode: string;
                        credit?: number;
                        debit?: number;
                        description?: string;
                        dimensionOptionIds?: string[];
                    }[];
                    invoiceId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                        data: {
                            transactionId: string;
                            journalId: string;
                            logicalJournalId: string;
                        };
                    };
                };
            };
            /** @description Bad request - validation error, missing/invalid system account setup (SYSTEM_ACCOUNT_VALIDATION), or an invoice that cannot take this payment (ASSIGNMENT_WITH_INVOICE, INVOICE_NOT_RECONCILABLE, INVOICE_PAYMENT_REJECTED). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Transaction not found or already reconciled */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description The transaction is dated in the entity's locked period (ACCOUNTING_PERIOD_LOCKED) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "transactions.reverse": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
                transactionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    reverseReason?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                        data: {
                            transactionId: string;
                            logicalJournalId: string;
                            reversalJournalId: string;
                            /** Format: date-time */
                            reversedAt: string;
                            reverseReason: string;
                        };
                    };
                };
            };
            /** @description Bad request - validation error or transaction cannot be reversed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Transaction not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /**
             * @description The receipt can't be unmatched because some of its credit was refunded
             *     (`PAYMENT_REFUNDED`). Unmatch the refund first.
             *     Also returned when the transaction is dated in the entity's locked
             *     period (`ACCOUNTING_PERIOD_LOCKED`).
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "transactions.list": {
        parameters: {
            query?: {
                /** @description Page number (starts at 1) */
                page?: number;
                /** @description Number of items per page */
                pageSize?: number;
                /** @description Start date for filtering transactions (ISO 8601 format) */
                dateFrom?: string;
                /** @description End date for filtering transactions (ISO 8601 format) */
                dateTo?: string;
                /** @description Include transactions dated before the entity's conversion date (default false) */
                includePreConversion?: "true" | "false";
                /** @description Filter by journal ID to get transactions reconciled to a specific journal */
                journalId?: string;
                /** @description Filter by reconciliation status */
                reconciliationStatus?: "reconciled" | "unreconciled";
                /**
                 * @description `full` (default) returns each transaction with its bank account, linked GL account, user, merchant, category and suggestions in full.
                 *     `compact` returns what coding needs: the transaction's own fields, the bank account's id and name, merchant and category names, the reconciliation status, and each suggestion's source, confidence, rule name and lines as account code, account name, tax code, proportion, debit and credit.
                 */
                view?: "full" | "compact";
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: ({
                            entityId: string | null;
                            /** @enum {string} */
                            reconciliationStatus: "reconciled" | "unreconciled";
                            journalId: string | null;
                            bankAccount: {
                                id: string;
                                entityId: string | null;
                                externalId: string;
                                name: string;
                                alias: string | null;
                                institution: string | null;
                                accountNumber: string | null;
                                logoUrl: string | null;
                                type: string;
                                sourceType: string | null;
                                entityAccount: {
                                    id: string;
                                    updatedAt?: string;
                                    reportCategoryReviewedAt?: string | null;
                                    reportCategoryReviewVersion?: number;
                                    code: string;
                                    name: string;
                                    type: string;
                                    subtype: string;
                                    reportGroup: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                        accountType: string;
                                    } | null;
                                    reportCategory: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                    } | null;
                                    taxCode: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    isSystem: boolean;
                                    systemRole?: string | null;
                                    parentId?: string | null;
                                    isExcluded?: boolean;
                                    isIncluded?: boolean;
                                    /** @enum {string} */
                                    source?: "template" | "overridden" | "custom";
                                } | null;
                            };
                            merchant: {
                                id: string;
                                name: string;
                                provider: string | null;
                                identifier: string;
                            } | null;
                            category: {
                                id: string;
                                name: string;
                                identifier: string;
                            } | null;
                            user: {
                                id: string;
                                email: string;
                                name: string | null;
                                tradingName: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            };
                            suggestions?: {
                                id: string;
                                sourceType: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                confidence: string;
                                status: string;
                                ruleId: string | null;
                                ruleName: string | null;
                                lines: {
                                    id: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    proportion: string | null;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    credit: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    debit: string;
                                    entityAccountId: string;
                                    entityAccount: {
                                        id: string;
                                        code: string;
                                        name: string;
                                    };
                                    taxRateId: string | null;
                                    taxRate: {
                                        id: string;
                                        code: string;
                                        name: string;
                                        description: string | null;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        rate: string;
                                    } | null;
                                }[];
                            }[];
                            id: string;
                            /** Format: date-time */
                            date: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            amount: string;
                            description: string;
                            type: string;
                            particulars: string | null;
                            code: string | null;
                            reference: string | null;
                        } | {
                            bankAccount: {
                                id: string;
                                name: string;
                            };
                            merchant: string | null;
                            category: string | null;
                            /** @enum {string} */
                            reconciliationStatus: "reconciled" | "unreconciled";
                            journalId: string | null;
                            suggestions: {
                                id: string;
                                sourceType: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                confidence: string;
                                ruleName: string | null;
                                lines: {
                                    accountCode: string;
                                    accountName: string;
                                    taxCode: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    proportion: string | null;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    debit: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    credit: string;
                                }[];
                            }[];
                            id: string;
                            /** Format: date-time */
                            date: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            amount: string;
                            description: string;
                            type: string;
                            particulars: string | null;
                            code: string | null;
                            reference: string | null;
                        })[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Bad request - missing or invalid parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        field?: string;
                        value?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "reports.compareTrialBalance": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    reportMode: "movement";
                    from: string;
                    to: string;
                    rows: ({
                        code: string;
                        debit: string;
                        credit: string;
                    } | {
                        code: string;
                        balance: string;
                    })[];
                    mapping?: {
                        [key: string]: string;
                    };
                    tolerance?: string;
                    includeReportPlacement?: boolean;
                } | {
                    /** @enum {string} */
                    reportMode: "cumulative";
                    asOfDate: string;
                    rows: ({
                        code: string;
                        debit: string;
                        credit: string;
                    } | {
                        code: string;
                        balance: string;
                    })[];
                    mapping?: {
                        [key: string]: string;
                    };
                    tolerance?: string;
                    includeReportPlacement?: boolean;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        reportPlacement?: {
                            xeroCode: string;
                            prosaicCode: string;
                            reportGroup: {
                                key: string;
                                name: string;
                            } | null;
                            reportCategory: {
                                key: string;
                                name: string;
                            } | null;
                        }[];
                        metadata: {
                            /** @enum {string} */
                            reportMode: "cumulative";
                            asOfDate: string;
                            entityId: string;
                            currency: string;
                            timezone: string;
                        } | {
                            /** @enum {string} */
                            reportMode: "movement";
                            from: string;
                            to: string;
                            entityId: string;
                            currency: string;
                            timezone: string;
                        };
                        isTied: boolean;
                        matched: number;
                        differences: {
                            prosaicCode: string;
                            prosaicBalance: string;
                            difference: string;
                            xeroCode: string;
                            xeroBalance: string;
                        }[];
                        unmappedXero: {
                            xeroCode: string;
                            xeroBalance: string;
                        }[];
                        missingInProsaic: {
                            xeroCode: string;
                            xeroBalance: string;
                            prosaicCode?: string;
                        }[];
                        extraInProsaic: {
                            prosaicCode: string;
                            prosaicBalance: string;
                        }[];
                        ambiguous: {
                            candidateProsaicCodes: string[];
                            xeroCode: string;
                            xeroBalance: string;
                        }[];
                        totals: {
                            xero: {
                                debit: string;
                                credit: string;
                            };
                            prosaic: {
                                debit: string;
                                credit: string;
                            };
                            difference: {
                                debit: string;
                                credit: string;
                            };
                        };
                    };
                };
            };
            /** @description Invalid request body or missing system account setup. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Invalid or missing credentials. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity-scoped token targets a different entity. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity is absent or the caller lacks view permission. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description TRIAL_BALANCE_NOT_READY: recent posted journal lines have not reached the report. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error: string;
                        /** @enum {string} */
                        code: "TRIAL_BALANCE_NOT_READY";
                    };
                };
            };
        };
    };
    "reports.trialBalance": {
        parameters: {
            query?: {
                /** @description As-of date for cumulative mode. Defaults to today. */
                asOfDate?: string;
                /** @description Report calculation mode */
                reportMode?: "cumulative" | "movement";
                /** @description Start date for movement mode. */
                movementStartDate?: string;
                /** @description End date for movement mode. */
                movementEndDate?: string;
                /**
                 * @description How to group accounts. Use `reportGroup` for saved report groups in the entity's country order. Each group's `type` is its stable key and `name` is its label. Accounts without a saved group appear together under `unassigned`. Use `none` to group rows yourself.
                 *     **Deprecated.** Use `groupBy=reportGroup` in place of `groupBy=subtype`.
                 */
                groupBy?: "type" | "subtype" | "reportGroup" | "none";
                /** @description Include accounts with zero balances */
                includeZeroBalances?: "true" | "false";
                /** @description Whether to include comparison columns */
                comparison?: "none" | "periods";
                /** @description Type of comparison period. Used when comparison=periods. */
                comparisonType?: "year" | "month";
                /** @description Number of comparison periods (1-12). Used when comparison=periods. */
                comparisonPeriods?: string;
                /** @description Snap comparison dates to end of month */
                compareToEndOfMonth?: "true" | "false";
                /** @description Snap comparison dates to end of financial year (31 March) */
                compareToEndOfFinancialYear?: "true" | "false";
            };
            header?: never;
            path: {
                entityId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            generatedAt: string;
                            currency: string;
                            timezone: string;
                            /** @enum {string} */
                            reportType: "trial-balance";
                            asOfDate: string;
                            movementStartDate?: string;
                            movementEndDate?: string;
                        };
                        totals: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalDebits: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalCredits: string;
                            isBalanced: boolean;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            variance: string;
                        };
                        accountGroups: {
                            type: string;
                            name: string;
                            accounts: {
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @enum {string} */
                                accountType: "Equity" | "Revenue" | "Expense" | "Asset" | "Liability";
                                accountSubtype: string;
                                reportGroupKey?: string | null;
                                reportGroupName?: string;
                                reportCategoryKey?: string | null;
                                reportGroup?: {
                                    key: string;
                                    name: string;
                                } | null;
                                reportCategory?: {
                                    key: string;
                                    name: string;
                                } | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debitBalance: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                creditBalance: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                netBalance: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebit: string;
                                isSystemGenerated?: boolean;
                                /** @enum {string|null} */
                                earningsType?: "retained" | null;
                            }[];
                            subtotal: {
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debits: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                credits: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                net: string;
                            };
                        }[];
                    } | {
                        metadata: {
                            entityId: string;
                            entityName: string;
                            generatedAt: string;
                            currency: string;
                            timezone: string;
                            /** @enum {string} */
                            reportType: "trial-balance-comparison";
                            asOfDate: string;
                            comparisonPeriods: string[];
                            comparisonPeriodDates?: string[];
                            comparisonType: string;
                        };
                        totals: {
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalDebits: string;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            totalCredits: string;
                            isBalanced: boolean;
                            /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                            variance: string;
                        };
                        comparisonTotals: {
                            [key: string]: {
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebits: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredits: string;
                                isBalanced: boolean;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                variance: string;
                            };
                        };
                        accountGroups: {
                            type: string;
                            name: string;
                            accounts: {
                                comparisonPeriods: {
                                    [key: string]: {
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        debitBalance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        creditBalance: string;
                                        /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                        netBalance: string;
                                    };
                                };
                                accountId: string;
                                accountCode: string;
                                accountName: string;
                                /** @enum {string} */
                                accountType: "Equity" | "Revenue" | "Expense" | "Asset" | "Liability";
                                accountSubtype: string;
                                reportGroupKey?: string | null;
                                reportGroupName?: string;
                                reportCategoryKey?: string | null;
                                reportGroup?: {
                                    key: string;
                                    name: string;
                                } | null;
                                reportCategory?: {
                                    key: string;
                                    name: string;
                                } | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debitBalance: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                creditBalance: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                netBalance: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalCredit: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                totalDebit: string;
                                isSystemGenerated?: boolean;
                                /** @enum {string|null} */
                                earningsType?: "retained" | null;
                            }[];
                            subtotal: {
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                debits: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                credits: string;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                net: string;
                            };
                            comparisonSubtotals: {
                                [key: string]: {
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    debits: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    credits: string;
                                    /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                    net: string;
                                };
                            };
                        }[];
                    };
                };
            };
            /** @description Bad request - invalid query parameters or missing/invalid system account setup (SYSTEM_ACCOUNT_VALIDATION). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden - No access to the specified entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "entities.list": {
        parameters: {
            query?: {
                /** @description Filter entities by specific entity ID */
                entityId?: string;
                /** @description Filter entities by client user ID (returns entities where the user is a member) */
                clientId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            type: string;
                            currentTemplateId: string | null;
                            defaultTaxAccountId: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            isGstRegistered: boolean | null;
                            gstNumber: string | null;
                            autoCreateGstReturns: boolean | null;
                            areGstReportsAutomated: boolean | null;
                            industryCode: string | null;
                            nzbn: string | null;
                            settingsUrl: string;
                            gstPeriodMonths: number | null;
                            gstBasis: string | null;
                            financialYearStartMonth: number;
                            conversionDate: string | null;
                            gstFilingStartDate: string | null;
                            currency: string;
                            bankAccounts: {
                                id: string;
                                entityId: string | null;
                                externalId: string;
                                name: string;
                                alias: string | null;
                                institution: string | null;
                                accountNumber: string | null;
                                logoUrl: string | null;
                                type: string;
                                sourceType: string | null;
                                entityAccount: {
                                    id: string;
                                    updatedAt?: string;
                                    reportCategoryReviewedAt?: string | null;
                                    reportCategoryReviewVersion?: number;
                                    code: string;
                                    name: string;
                                    type: string;
                                    subtype: string;
                                    reportGroup: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                        accountType: string;
                                    } | null;
                                    reportCategory: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                    } | null;
                                    taxCode: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    isSystem: boolean;
                                    systemRole?: string | null;
                                    parentId?: string | null;
                                    isExcluded?: boolean;
                                    isIncluded?: boolean;
                                    /** @enum {string} */
                                    source?: "template" | "overridden" | "custom";
                                } | null;
                            }[];
                            clients: {
                                id: string;
                                email: string;
                                name: string | null;
                                tradingName: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            }[];
                            taxRates: {
                                id: string;
                                code: string;
                                name: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                rate: string;
                            }[];
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "entities.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    accountTemplateId: string;
                    /** @enum {string} */
                    type: "individual" | "company" | "trust" | "partnership" | "rental" | "other";
                    industryCode: string;
                    email?: string;
                    gstNumber?: string;
                    website?: string;
                    bankAccountIds?: string[];
                    nzbn?: string;
                    conversionDate?: string | null;
                    gstFilingStartDate?: string;
                    isGstRegistered?: boolean;
                    /** @enum {string} */
                    gstPeriod?: "2" | "1" | "3" | "6" | "12";
                    accountingLockDate?: string | null;
                    accountingAdminLockDate?: string | null;
                    parties?: {
                        name: string;
                        roles: ("other" | "director" | "shareholder" | "trustee" | "partner" | "beneficiary" | "settlor" | "owner")[];
                        id?: string;
                        isOrganisation?: boolean;
                        nzbn?: string;
                        shares?: number;
                        /** @enum {string} */
                        source?: "manual" | "nzbn";
                        sourceReferences?: {
                            /** @enum {string} */
                            source: "nzbn-role";
                            sourceEntityNzbn: string;
                            uniqueIdentifier: string;
                        }[];
                    }[];
                    workspaceDimensionIds?: string[];
                    irdNumber?: string;
                    accountingLockReason?: string;
                    clientIds?: string[];
                    isDemo?: boolean;
                    demoType?: string;
                    registeredAddress?: string;
                    postalAddress?: string;
                    phone?: string;
                    tradingNames?: string[];
                    registrationDate?: string;
                    entityStatus?: string;
                    entityTypeDescription?: string;
                    companyNumber?: string;
                    autoCreateGstReturns?: boolean;
                    areGstReportsAutomated?: boolean;
                    expectedWorkspaceId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            type: string;
                            currentTemplateId: string | null;
                            defaultTaxAccountId: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            isGstRegistered: boolean | null;
                            gstNumber: string | null;
                            autoCreateGstReturns: boolean | null;
                            areGstReportsAutomated: boolean | null;
                            industryCode: string | null;
                            nzbn: string | null;
                            settingsUrl: string;
                            gstPeriodMonths: number | null;
                            gstBasis: string | null;
                            financialYearStartMonth: number;
                            conversionDate: string | null;
                            gstFilingStartDate: string | null;
                            currency: string;
                            bankAccounts: {
                                id: string;
                                entityId: string | null;
                                externalId: string;
                                name: string;
                                alias: string | null;
                                institution: string | null;
                                accountNumber: string | null;
                                logoUrl: string | null;
                                type: string;
                                sourceType: string | null;
                                entityAccount: {
                                    id: string;
                                    updatedAt?: string;
                                    reportCategoryReviewedAt?: string | null;
                                    reportCategoryReviewVersion?: number;
                                    code: string;
                                    name: string;
                                    type: string;
                                    subtype: string;
                                    reportGroup: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                        accountType: string;
                                    } | null;
                                    reportCategory: {
                                        id: string;
                                        key: string;
                                        name: string;
                                        status: string;
                                    } | null;
                                    taxCode: string;
                                    description: string | null;
                                    mappedCode: string | null;
                                    isSystem: boolean;
                                    systemRole?: string | null;
                                    parentId?: string | null;
                                    isExcluded?: boolean;
                                    isIncluded?: boolean;
                                    /** @enum {string} */
                                    source?: "template" | "overridden" | "custom";
                                } | null;
                            }[];
                            clients: {
                                id: string;
                                email: string;
                                name: string | null;
                                tradingName: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            }[];
                            taxRates: {
                                id: string;
                                code: string;
                                name: string;
                                description: string | null;
                                /** @description Exact decimal serialized as a string. Use Decimal.js for arithmetic. */
                                rate: string;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation failed, or system account setup is missing or invalid (SYSTEM_ACCOUNT_VALIDATION). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                        details?: Record<string, never>;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /**
             * @description Forbidden. Either the token is scoped to a single entity
             *     (`TOKEN_ENTITY_SCOPE`), or the token's workspace role is not a firm
             *     staff role — advisor, admin or workspace owner (`INSUFFICIENT_ROLE`).
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Workspace not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /**
             * @description The authenticated workspace differs from expectedWorkspaceId (WORKSPACE_MISMATCH).
             *     One or more of the supplied bankAccountIds is already linked to a different entity
             *     (BANK_ACCOUNT_ASSIGNED_TO_DIFFERENT_ENTITY).
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkspaceMismatchError"] | {
                        error: string;
                        /** @enum {string} */
                        code: "BANK_ACCOUNT_ASSIGNED_TO_DIFFERENT_ENTITY";
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "extensions.request": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                extensionId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    connection: string;
                    path: string;
                    method?: string;
                    headers?: {
                        [key: string]: string;
                    };
                    body?: unknown;
                    timeoutMs?: number;
                    entityId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: number;
                        ok: boolean;
                        headers: {
                            [key: string]: string;
                        };
                        body: unknown;
                    };
                };
            };
            /** @description The token is not for this extension, or the host is not allowed */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The connection is not connected */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "globalAccounts.list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            code: string;
                            name: string;
                            description: string | null;
                            type: string;
                            subtype: string;
                            isSystem: boolean;
                            taxCode: string | null;
                            metadata: unknown;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "gstReturns.list": {
        parameters: {
            query?: {
                /** @description Return only GST returns for this entity */
                entityId?: string;
                /**
                 * @description Return only GST returns in these lifecycle statuses. Repeatable, and
                 *     a comma-separated list means the same thing — `?status=draft&status=filed`
                 *     and `?status=draft,filed` are equivalent. Omit for every status;
                 *     nothing is filtered out by default, so completed returns appear
                 *     alongside outstanding ones. To see only live work, list the seven
                 *     statuses other than `completed`.
                 */
                status?: string[];
                /** @description Return only GST returns whose period ends on or after this NZ date */
                dateFrom?: string;
                /** @description Return only GST returns whose period starts on or before this NZ date */
                dateTo?: string;
                /** @description Return only GST returns due on or after this NZ date */
                dueAfter?: string;
                /** @description Return only GST returns due on or before this NZ date */
                dueBefore?: string;
                /** @description Include draft returns whose period has not started yet (default false) */
                includeFutureDrafts?: "true" | "false";
                /** @description Page number (default 1) */
                page?: number;
                /** @description Items per page (default 100) */
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            name: string;
                            description: string;
                            /** @enum {string} */
                            status: "rejected" | "completed" | "draft" | "finalised" | "filed" | "filed_externally" | "accepted" | "awaiting_payment";
                            dateFrom: string;
                            dateTo: string;
                            dueDate: string;
                            isOverdue: boolean;
                            netGstPosition: number | null;
                            unreconciledTransactionCount: number;
                            hasAmendment: boolean;
                            finalisedAt: string | null;
                            irdFiledAt: string | null;
                            updatedAt: string;
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Invalid query parameters */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Unauthorized - invalid or missing credentials */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description An entity-scoped token asked for an entity it is not pinned to */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Workspace not found or not accessible with these credentials */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiErrorResponse"];
                };
            };
        };
    };
    "industryCodes.search": {
        parameters: {
            query: {
                q: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            code: string;
                            description: string;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Search term is invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace access required */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "invoices.list": {
        parameters: {
            query?: {
                /** @description Return invoices for one entity. */
                entityId?: string;
                /** @description Return invoices whose entity is associated with this client user. */
                clientId?: string;
                /** @description Filter by persisted invoice lifecycle status. */
                status?: "DRAFT" | "VOIDED" | "PAID" | "FINALISED";
                /** @description Return invoices updated on or after this ISO 8601 timestamp. */
                updatedSince?: string;
                page?: number;
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            entityId: string;
                            workspaceId: string;
                            fileId: string | null;
                            invoiceNumber: string | null;
                            status: string;
                            taxMode: string;
                            /** Format: date-time */
                            issueDate: string;
                            /** Format: date-time */
                            dueDate: string | null;
                            /** Format: date-time */
                            sentAt: string | null;
                            contactId: string | null;
                            recipientEmails: string[];
                            recipientName: string;
                            recipientEmail: string | null;
                            recipientAddress: string | null;
                            bankAccountId: string | null;
                            bankAccountName: string | null;
                            subtotal: number;
                            taxTotal: number;
                            total: number;
                            currency: string;
                            amountDue: number | null;
                            notes: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            lines: {
                                id: string;
                                description: string;
                                quantity: number;
                                unitPrice: number;
                                taxRate: number;
                                taxRateCode: string | null;
                                entityAccountId: string | null;
                                amount: number;
                                taxAmount: number;
                                position: number;
                            }[];
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Invalid query parameters. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "me.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            email: string;
                            name: string | null;
                            currentWorkspace: {
                                id: string;
                                name: string;
                                country: string;
                            } | null;
                            workspaces: {
                                id: string;
                                name: string;
                                /** @enum {string} */
                                role: "client" | "standard_user" | "admin" | "accountant" | "advisor" | "workspace_owner";
                                subscriptionState: string;
                            }[];
                            hasConnectedBankAccounts: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key/token */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description User not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "nzbn.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                nzbn: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            gstNumber?: string;
                            nzbn: string;
                            name: string;
                            entityTypeCode: string;
                            status: string;
                            industryCode: string | null;
                            industryDescription: string | null;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid NZBN */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace access required */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Business absent from the register */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The workspace or the NZBN Register has reached its lookup limit */
            429: {
                headers: {
                    /** @description Seconds to wait or HTTP date when the caller can retry */
                    "Retry-After"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error: string;
                        /** @enum {string} */
                        code: "RATE_LIMITED";
                    };
                };
            };
            /** @description The register is unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "nzbn.search": {
        parameters: {
            query: {
                q: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            gstNumber?: string;
                            nzbn: string;
                            name: string;
                            entityTypeCode: string;
                            status: string;
                            industryCode: string | null;
                            industryDescription: string | null;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Search term is invalid */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace access required */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The workspace or the NZBN Register has reached its lookup limit */
            429: {
                headers: {
                    /** @description Seconds to wait or HTTP date when the caller can retry */
                    "Retry-After"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error: string;
                        /** @enum {string} */
                        code: "RATE_LIMITED";
                    };
                };
            };
            /** @description The register is unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "reportCategories.listForWorkspace": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            country: string;
                            legacyDefaults?: {
                                globalAccountId: string;
                                code: string;
                                groupKey: string;
                                categoryKey: string | null;
                            }[];
                            xeroReportMappings?: {
                                [key: string]: {
                                    groupKey: string;
                                    categoryKey: string | null;
                                };
                            };
                            groups: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                accountType: string;
                                description: string | null;
                                parentId: string | null;
                                sortOrder: number;
                                isHeading: boolean;
                                isAssignable: boolean;
                                allowGroupOnly: boolean;
                            }[];
                            categories: {
                                id: string;
                                key: string;
                                name: string;
                                status: string;
                                description: string;
                                codingGuidance: string | null;
                                defaultGroupId: string;
                                allowedGroupIds: string[];
                            }[];
                            workspaceId: string;
                            reportingInputsEnabled: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid entity ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Missing or invalid bearer authentication */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Bearer token is pinned to another entity */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity not found or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected failure loading the taxonomy */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Permission service temporarily unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "version.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        version: string;
                        name: string;
                        status: string;
                    };
                };
            };
        };
    };
    "rules.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            isActive: boolean;
                            targetType: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            conditions: {
                                id: string;
                                field: string;
                                operator: string;
                                value: string;
                                secondValue: string | null;
                            }[];
                            actions: {
                                id: string;
                                actionType: string;
                                payload: unknown;
                            }[];
                            scopes: {
                                id: string;
                                scopeType: string;
                                entity: {
                                    id: string;
                                    name: string;
                                } | null;
                                bankAccount: {
                                    id: string;
                                    name: string;
                                } | null;
                                accountTemplate: {
                                    id: string;
                                    name: string;
                                } | null;
                            }[];
                        };
                    };
                };
            };
            /** @description Invalid rule ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Rule or workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "rules.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @enum {boolean} */
                            success: true;
                        };
                    };
                };
            };
            /** @description Invalid rule ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Rule or workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "rules.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    description?: string | null;
                    isActive?: boolean;
                    conditions?: {
                        /** @enum {string} */
                        field: "description" | "type" | "date" | "amount" | "category" | "merchant";
                        /** @enum {string} */
                        operator: "endsWith" | "startsWith" | "is" | "equals" | "gte" | "contains" | "gt" | "lt" | "lte" | "between";
                        value: string;
                        secondValue?: string | null;
                    }[];
                    /** @enum {string} */
                    targetType?: "bank_transaction";
                    actions?: {
                        /** @enum {string} */
                        actionType: "post_journal" | "tag_dimensions";
                        payload: unknown;
                    }[];
                    scopes?: ({
                        /** @enum {string} */
                        scopeType: "workspace";
                    } | {
                        /** @enum {string} */
                        scopeType: "template";
                        accountTemplateId: string;
                    } | {
                        /** @enum {string} */
                        scopeType: "entity";
                        entityId: string;
                    } | {
                        /** @enum {string} */
                        scopeType: "bank_account";
                        bankAccountId: string;
                    })[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            isActive: boolean;
                            targetType: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            conditions: {
                                id: string;
                                field: string;
                                operator: string;
                                value: string;
                                secondValue: string | null;
                            }[];
                            actions: {
                                id: string;
                                actionType: string;
                                payload: unknown;
                            }[];
                            scopes: {
                                id: string;
                                scopeType: string;
                                entity: {
                                    id: string;
                                    name: string;
                                } | null;
                                bankAccount: {
                                    id: string;
                                    name: string;
                                } | null;
                                accountTemplate: {
                                    id: string;
                                    name: string;
                                } | null;
                            }[];
                        };
                    };
                };
            };
            /**
             * @description Validation failed. Covers both shape errors (missing/invalid fields)
             *     and action-payload semantic errors caught by the request schema
             *     (e.g. proportion lines must sum to 1).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Rule or workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description Rule failed service-level validation against workspace data
             *     (e.g. unknown tax rate codes, account codes not allowed by the
             *     action type). Distinct from 400, which is raised by the request
             *     schema before the service is called.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "rules.list": {
        parameters: {
            query?: {
                /**
                 * @description Filter rules by active status. `true` (default) returns only active rules,
                 *     `false` returns only inactive rules, `all` returns both.
                 */
                isActive?: "true" | "all" | "false";
                /**
                 * @description Only rules whose scope reaches this entity: workspace-wide rules, rules on
                 *     the entity's chart template, rules on the entity itself, and rules on any of
                 *     its bank accounts.
                 */
                entityId?: string;
                page?: number;
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            isActive: boolean;
                            targetType: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            conditions: {
                                id: string;
                                field: string;
                                operator: string;
                                value: string;
                                secondValue: string | null;
                            }[];
                            actions: {
                                id: string;
                                actionType: string;
                                payload: unknown;
                            }[];
                            scopes: {
                                id: string;
                                scopeType: string;
                                entity: {
                                    id: string;
                                    name: string;
                                } | null;
                                bankAccount: {
                                    id: string;
                                    name: string;
                                } | null;
                                accountTemplate: {
                                    id: string;
                                    name: string;
                                } | null;
                            }[];
                        }[];
                        pagination: {
                            currentPage: number;
                            pageSize: number;
                            totalCount: number;
                            totalPages: number;
                            hasNextPage: boolean;
                            hasPreviousPage: boolean;
                        };
                    };
                };
            };
            /** @description Validation failed */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found, or entityId is not in the workspace */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "rules.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    conditions: {
                        /** @enum {string} */
                        field: "description" | "type" | "date" | "amount" | "category" | "merchant";
                        /** @enum {string} */
                        operator: "endsWith" | "startsWith" | "is" | "equals" | "gte" | "contains" | "gt" | "lt" | "lte" | "between";
                        value: string;
                        secondValue?: string | null;
                    }[];
                    actions: {
                        /** @enum {string} */
                        actionType: "post_journal" | "tag_dimensions";
                        payload: unknown;
                    }[];
                    scopes: ({
                        /** @enum {string} */
                        scopeType: "workspace";
                    } | {
                        /** @enum {string} */
                        scopeType: "template";
                        accountTemplateId: string;
                    } | {
                        /** @enum {string} */
                        scopeType: "entity";
                        entityId: string;
                    } | {
                        /** @enum {string} */
                        scopeType: "bank_account";
                        bankAccountId: string;
                    })[];
                    description?: string | null;
                    isActive?: boolean;
                    /** @enum {string} */
                    targetType?: "bank_transaction";
                    /** @enum {string} */
                    source?: "ai" | "manual" | "duplicate" | "transactions_filters" | "transactions_reconcile" | "dimension_proposal" | "demo_seed";
                    expectedWorkspaceId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            description: string | null;
                            isActive: boolean;
                            targetType: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            conditions: {
                                id: string;
                                field: string;
                                operator: string;
                                value: string;
                                secondValue: string | null;
                            }[];
                            actions: {
                                id: string;
                                actionType: string;
                                payload: unknown;
                            }[];
                            scopes: {
                                id: string;
                                scopeType: string;
                                entity: {
                                    id: string;
                                    name: string;
                                } | null;
                                bankAccount: {
                                    id: string;
                                    name: string;
                                } | null;
                                accountTemplate: {
                                    id: string;
                                    name: string;
                                } | null;
                            }[];
                        };
                    };
                };
            };
            /**
             * @description Validation failed. Covers both shape errors (missing/invalid fields)
             *     and action-payload semantic errors caught by the request schema
             *     (e.g. proportion lines must sum to 1).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The authenticated workspace differs from expectedWorkspaceId (WORKSPACE_MISMATCH). */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkspaceMismatchError"];
                };
            };
            /**
             * @description Rule failed service-level validation against workspace data
             *     (e.g. unknown tax rate codes, account codes not allowed by the
             *     action type). Distinct from 400, which is raised by the request
             *     schema before the service is called.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "scheduledTasks.retrieve": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            prompt: string;
                            entityId: string | null;
                            cron: string;
                            schedule: string;
                            timezone: string;
                            isEnabled: boolean;
                            autoApproveWrites: boolean;
                            emailTo: string | null;
                            /** Format: date-time */
                            lastRunAt: string | null;
                            lastStatus: string | null;
                            lastError: string | null;
                            runCount: number;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Task not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "scheduledTasks.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            deleted: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Task not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "scheduledTasks.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    prompt?: string;
                    entityId?: string | null;
                    schedule?: {
                        /** @enum {string} */
                        cadence: "daily" | "weekdays" | "weekly" | "monthly";
                        hour: number;
                        minute: number;
                        weekday?: number;
                        dayOfMonth?: number;
                    };
                    isEnabled?: boolean;
                    autoApproveWrites?: boolean;
                    emailTo?: string | null;
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            prompt: string;
                            entityId: string | null;
                            cron: string;
                            schedule: string;
                            timezone: string;
                            isEnabled: boolean;
                            autoApproveWrites: boolean;
                            emailTo: string | null;
                            /** Format: date-time */
                            lastRunAt: string | null;
                            lastStatus: string | null;
                            lastError: string | null;
                            runCount: number;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Validation failed, or the email recipient is not a workspace member */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity is outside the caller's access */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Task not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "scheduledTasks.run": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            queued: boolean;
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid task ID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Task not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "scheduledTasks.list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            prompt: string;
                            entityId: string | null;
                            cron: string;
                            schedule: string;
                            timezone: string;
                            isEnabled: boolean;
                            autoApproveWrites: boolean;
                            emailTo: string | null;
                            /** Format: date-time */
                            lastRunAt: string | null;
                            lastStatus: string | null;
                            lastError: string | null;
                            runCount: number;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "scheduledTasks.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    prompt: string;
                    schedule: {
                        /** @enum {string} */
                        cadence: "daily" | "weekdays" | "weekly" | "monthly";
                        hour: number;
                        minute: number;
                        weekday?: number;
                        dayOfMonth?: number;
                    };
                    entityId?: string | null;
                    isEnabled?: boolean;
                    autoApproveWrites?: boolean;
                    emailTo?: string | null;
                    expectedWorkspaceId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            name: string;
                            prompt: string;
                            entityId: string | null;
                            cron: string;
                            schedule: string;
                            timezone: string;
                            isEnabled: boolean;
                            autoApproveWrites: boolean;
                            emailTo: string | null;
                            /** Format: date-time */
                            lastRunAt: string | null;
                            lastStatus: string | null;
                            lastError: string | null;
                            runCount: number;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        };
                    };
                };
            };
            /** @description Validation failed, or the email recipient is not a workspace member */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Entity is outside the caller's access */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description The authenticated workspace differs from expectedWorkspaceId (WORKSPACE_MISMATCH).
             *     The workspace has reached its scheduled-task limit (TASK_LIMIT_EXCEEDED).
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkspaceMismatchError"] | {
                        error: string;
                        /** @enum {string} */
                        code: "TASK_LIMIT_EXCEEDED";
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "transactions.reconcileBulk": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    updates: {
                        id: string;
                        invoiceId?: string;
                        invoiceAllocations?: {
                            invoiceId: string;
                            amount: number;
                        }[];
                        billAllocations?: {
                            billId: string;
                            amount: number;
                        }[];
                        refundCredit?: {
                            contactId: string;
                        };
                        creditHolding?: {
                            accountCode: string;
                            taxCode: string;
                        };
                        fixedAssetDisposal?: {
                            fixedAssetId: string;
                            reverseLaterDepreciation?: boolean;
                            saleTaxCode?: string;
                            accountCodes?: {
                                loss?: string;
                                private_loss?: string;
                                private_gain?: string;
                                depreciation_recovery?: string;
                                capital_gain?: string;
                                gain?: string;
                            };
                        };
                        fixedAssetPurchase?: {
                            name: string;
                            entityFixedAssetTypeId: string;
                            startDate: string;
                            depreciationMethod: string;
                            assetNumber?: string;
                            businessUsePercentage?: number;
                            taxCode?: string;
                            depreciationRate?: number;
                            usefulLifeYears?: number;
                        };
                        narration?: string;
                        /** @enum {string} */
                        taxMode?: "TAX_EXCLUSIVE" | "TAX_INCLUSIVE" | "NO_TAX";
                        fileIds?: string[];
                        destinationEntityId?: string;
                        assignment?: {
                            code: string;
                            name: string;
                            taxCode: string;
                            credit?: number;
                            debit?: number;
                            description?: string;
                            destinationEntityId?: string;
                            dimensionOptionIds?: string[];
                        }[];
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {boolean} */
                        success: true;
                        data: {
                            requestId: string;
                            transactionIds: string[];
                            status: string;
                            entityJobs: {
                                entityId: string;
                                jobId: string;
                                transactionCount: number;
                            }[];
                        };
                        message: string;
                    };
                };
            };
            /** @description Bad request - validation error, or an invoice that cannot take a payment (ASSIGNMENT_WITH_INVOICE, INVOICE_NOT_RECONCILABLE, INVOICE_PAYMENT_REJECTED) */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Unauthorized - Invalid or missing API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                    };
                };
            };
            /** @description Transaction(s) not found, already reconciled, or access denied */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Conflict - transactions already being processed, or a transaction is dated in an entity's locked period (ACCOUNTING_PERIOD_LOCKED) */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "Some transactions are already being processed: 550e8400-e29b-41d4-a716-446655440001, 550e8400-e29b-41d4-a716-446655440002",
                     *       "code": "TRANSACTIONS_ALREADY_PROCESSING"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        code?: string;
                    };
                };
            };
        };
    };
    "workspaceFixedAssetTypes.del": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** @enum {boolean} */
                            success: true;
                        };
                    };
                };
            };
            /** @description The ID is not a UUID (VALIDATION_ERROR) */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace, or workspace fixed asset type, not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "workspaceFixedAssetTypes.list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            workspaceId: string;
                            name: string;
                            depreciationMethod: string;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            assetAccountCode: string;
                            accumulatedDepreciationAccountCode: string;
                            depreciationExpenseAccountCode: string;
                            privateUseAccountCode: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            templateAssignments: {
                                id: string;
                                accountTemplateId: string;
                                accountTemplateName: string;
                                entityCount: number;
                            }[];
                        }[];
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "workspaceFixedAssetTypes.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    depreciationMethod: string;
                    assetAccountCode: string;
                    accumulatedDepreciationAccountCode: string;
                    depreciationExpenseAccountCode: string;
                    privateUseAccountCode: string | null;
                    usefulLifeYears?: number | null;
                    depreciationRate?: number | null;
                    templateIds?: string[];
                    applyToExistingEntities?: boolean;
                    expectedWorkspaceId?: string;
                };
            };
        };
        responses: {
            /** @description Successful response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            applied?: {
                                entitiesProcessed: number;
                                typesCreated: number;
                                typesSkipped: number;
                            };
                            id: string;
                            workspaceId: string;
                            name: string;
                            depreciationMethod: string;
                            usefulLifeYears: number | null;
                            depreciationRate: number | null;
                            assetAccountCode: string;
                            accumulatedDepreciationAccountCode: string;
                            depreciationExpenseAccountCode: string;
                            privateUseAccountCode: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            templateAssignments: {
                                id: string;
                                accountTemplateId: string;
                                accountTemplateName: string;
                                entityCount: number;
                            }[];
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /**
             * @description The body is not valid JSON (INVALID_JSON), validation failed
             *     (VALIDATION_ERROR), or a template ID is not in this workspace
             *     (INVALID_TEMPLATE_IDS).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Insufficient role */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description Another workspace type with the same asset account code is already
             *     assigned to one of the templates (DUPLICATE_ASSET_ACCOUNT_CODE), or
             *     the authenticated workspace differs from expectedWorkspaceId
             *     (WORKSPACE_MISMATCH).
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Internal server error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.propose": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    country: "NZ" | "AU";
                    accounts: {
                        name: string;
                        type: string;
                        code?: string | null;
                        taxName?: string | null;
                        reportCode?: string | null;
                        description?: string | null;
                    }[];
                };
            };
        };
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            country: string;
                            accounts: {
                                row: number;
                                /** @enum {string} */
                                source: "none" | "endpoint" | "fallback";
                                code: string | null;
                                isBank: boolean;
                                sourceCode: string | null;
                                name: string;
                                type: string | null;
                                description: string | null;
                                mappedCode: string | null;
                                taxCode: string | null;
                                groupKey: string | null;
                                categoryKey: string | null;
                                systemRole: string | null;
                            }[];
                            exceptions: {
                                accounts: {
                                    row: number;
                                    reasons: string[];
                                }[];
                                missingRequiredRoles: string[];
                            };
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Invalid accounts or workspace country mismatch */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace access required */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace unavailable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Failed to propose the chart */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "charts.listXeroReportMappings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            country: string;
                            mappings: {
                                [key: string]: {
                                    groupKey: string;
                                    categoryKey: string | null;
                                };
                            };
                        };
                        meta?: {
                            count: number;
                        };
                    };
                };
            };
            /** @description Missing or invalid bearer authentication */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Workspace or API access denied */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authorised workspace unavailable */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unexpected failure loading mappings */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
