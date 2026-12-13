import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import ts from 'typescript';

const fixture = mkdtempSync(join(tmpdir(), 'prosaic-sdk-consumer-'));
const archive = join(fixture, 'sdk.tgz');
execFileSync('yarn', ['pack', '--out', archive], { stdio: 'pipe' });
const entries = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trim().split('\n');
for (const entry of entries)
  if (
    !/^package\/(dist\/|skills\/prosaic-sdk\/|package\.json$|README\.md$|CHANGELOG\.md$|LICENSE$)/.test(
      entry,
    )
  )
    throw new Error(`Unexpected packed file: ${entry}`);
if (!entries.includes('package/skills/prosaic-sdk/SKILL.md'))
  throw new Error('The consumer skill is missing from the package');
const current = JSON.parse(readFileSync('package.json', 'utf8'));
writeFileSync(
  join(fixture, 'package.json'),
  JSON.stringify({
    private: true,
    type: 'module',
    packageManager: current.packageManager,
    dependencies: { 'prosaic-node': `file:${archive}` },
    devDependencies: {
      typescript: current.devDependencies.typescript,
      '@types/node': current.devDependencies['@types/node'],
    },
  }),
);
writeFileSync(join(fixture, '.yarnrc.yml'), 'nodeLinker: node-modules\n');
execFileSync('yarn', ['install', '--mode', 'skip-build', '--no-immutable'], {
  cwd: fixture,
  stdio: 'inherit',
});
const exercise = `const client = new Prosaic({ apiKey: 'package-test', fetch: async () => Response.json({data:{id:'packed'}}) }); const result = await client.me.retrieve(); if (result.data.id !== 'packed') throw new Error('Packed client failed');`;
writeFileSync(join(fixture, 'esm.mjs'), `import Prosaic from 'prosaic-node'; ${exercise}`);
writeFileSync(
  join(fixture, 'cjs.cjs'),
  `const {Prosaic} = require('prosaic-node'); (async()=>{ ${exercise} })().catch(error=>{console.error(error);process.exitCode=1});`,
);
for (const file of ['esm.mjs', 'cjs.cjs'])
  execFileSync(process.execPath, [file], { cwd: fixture, stdio: 'inherit' });
const typed = `import { Prosaic, type JournalsCreateBulkParams, type JournalsCreateParams, type EntityAccountsListResponse, type ChartsCreateParams } from 'prosaic-node'; const client = new Prosaic('test'); const p: JournalsCreateParams = { date:'2026-04-01', narration:'test', lines:[] }; void client.journals.create('e', p); const bulk: JournalsCreateBulkParams = { autoPost: false, journals: [p] }; void client.journals.createBulk('e', bulk).then(result => { result.data[0]?.id satisfies string | undefined; result.replayed satisfies boolean; }); void client.me.retrieve().then(result => { result.data.id satisfies string; const workspace = result.data.currentWorkspace; if (workspace) { workspace.id satisfies string; workspace.name satisfies string; workspace.country satisfies string; } }); void client.transactions.list('e', { dateFrom: '2025-01-01', includePreConversion: 'true', reconciliationStatus: 'unreconciled', view: 'compact' }); void client.files.list('e', { search: 'statement', limit: 10 }); void client.fixedAssets.update('e', 'a', { depreciationMethod: 'diminishing_value', depreciationRate: 13, usefulLifeYears: null }).then(result => result.data.depreciationRate satisfies number | null); // @ts-expect-error unknown depreciation method\nvoid client.fixedAssets.update('e', 'a', { depreciationMethod: 'declining' });\n void client.invoices.create('e', { taxMode: 'NO_TAX', issueDate: '2026-10-21', recipientName: 'Acme', bankAccountId: 'b', bankAccountName: 'Oulton Family Trust', lines: [] }).then(result => result.data.bankAccountName satisfies string | null); void client.reportCategories.list('e').then(result => result.data.groups[0]?.allowGroupOnly satisfies boolean | undefined); void client.entityAccounts.list('e').then(result => result.data[0]?.reportGroup?.key satisfies string | undefined); const groupOnlyCategory: EntityAccountsListResponse['data'][number]['reportCategory'] = null; void groupOnlyCategory; const rows = [{ date: '2026-09-21', description: 'Fee', amount: -7 }]; void client.bankAccounts.importTransactions('e', 'b', { filename: 'statement.csv', transactions: rows }); void client.bankAccounts.createWithTransactions('e', { name: 'Business', institution: 'Bank', filename: 'statement.csv', transactions: rows }); void client.bankAccounts.link('e', { bankAccountIds: ['b'] }).then(result => result.data[0]?.entityAccount?.id satisfies string | undefined); // @ts-expect-error missing required autoPost\nvoid client.journals.createBulk('e', { journals: [] }); // @ts-expect-error missing required narration and date\nvoid client.journals.create('e', { lines: [] }); // @ts-expect-error missing required entity ID\nvoid client.reportCategories.list();\nconst chart: ChartsCreateParams = { name: 'Firm chart', accounts: [{ code: '8500', name: 'GST', isIncluded: true, systemRole: 'GST' }] }; void client.charts.create(chart); void client.charts.update('c', { accounts: [{ code: '8500', isIncluded: true, systemRole: 'GST' }] }); void client.charts.listAccounts('c').then(result => result.data[0]?.systemRole satisfies string | null | undefined); // @ts-expect-error missing required name and institution\nvoid client.bankAccounts.createWithTransactions('e', { filename: 'statement.csv', transactions: rows }); // @ts-expect-error missing required bankAccountIds\nvoid client.bankAccounts.link('e', {});`;
const billTypes = `
void client.bills.create('e', { issueDate: '2026-11-24', fileId: 'f' }).then(result => result.data.fileId satisfies string | null);
void client.bills.update('e', 'b', { status: 'APPROVED' });
void client.bills.list('e', { displayStatuses: 'OVERDUE', pageSize: 25 }).then(result => result.data[0]?.amountDue satisfies string | null | undefined);
// @ts-expect-error missing required issueDate
void client.bills.create('e', { fileId: 'f' });
// @ts-expect-error unsupported lifecycle status
void client.bills.update('e', 'b', { status: 'PAID' });
`;
const workspaceTypes = `
import type { ClientsCreateParams, EntitiesCreateParams, RulesCreateParams, ScheduledTasksCreateParams } from 'prosaic-node';
const expectedWorkspaceId = '1a5c98e0-f82a-42d1-baf6-26bccbd93b14';
const guard = { expectedWorkspaceId };
guard satisfies Pick<ClientsCreateParams, 'expectedWorkspaceId'>;
guard satisfies Pick<EntitiesCreateParams, 'expectedWorkspaceId'>;
guard satisfies Pick<RulesCreateParams, 'expectedWorkspaceId'>;
guard satisfies Pick<ScheduledTasksCreateParams, 'expectedWorkspaceId'>;
void client.clients.create({ name: 'Example', email: 'example@example.test', sendInvite: false, ...guard });
// @ts-expect-error the workspace ID must be a string
void client.clients.create({ name: 'Example', email: 'example@example.test', expectedWorkspaceId: 123 });
`;
const reportingTypes = `
void client.reports.trialBalance('e', { groupBy: 'reportGroup' }).then(result => {
  const account = result.accountGroups[0]?.accounts[0];
  account?.reportGroup?.key satisfies string | undefined;
  account?.reportCategory?.key satisfies string | undefined;
});
// @ts-expect-error trial balance grouping uses saved report groups.
void client.reports.trialBalance('e', { groupBy: 'subtype' });
`;
const chartAccountTypes = `
void client.entityAccounts.list('e', { includeSystem: 'false' }).then(({ data }) => {
  for (const account of data) {
    account.systemRole satisfies string | null;
    account.isInterEntity satisfies boolean;
    // @ts-expect-error account property was retired
    void account.isSystem;
  }
});
`;
const declarations = typed + billTypes + workspaceTypes + reportingTypes + chartAccountTypes;
writeFileSync(join(fixture, 'esm.mts'), declarations);
writeFileSync(join(fixture, 'cjs.cts'), declarations);
execFileSync(
  'yarn',
  [
    'tsc',
    '--strict',
    '--noEmit',
    '--skipLibCheck',
    '--target',
    'ES2022',
    '--module',
    'NodeNext',
    '--moduleResolution',
    'NodeNext',
    'esm.mts',
    'cjs.cts',
  ],
  { cwd: fixture, stdio: 'inherit' },
);
console.log(
  `Packed contents, ESM/CommonJS runtime imports and TypeScript consumers passed (${entries.length} files)`,
);
if (process.argv[2] === '--live') {
  if (!process.argv[3]) throw new Error('Pass the private local fixture path after --live');
  const source = readFileSync('scripts/live-test.ts', 'utf8');
  const localImport = "from '../src/index.js'";
  if (!source.includes(localImport))
    throw new Error('Live test SDK import changed; update the packed consumer harness');
  const compiled = ts.transpileModule(source.replace(localImport, "from 'prosaic-node'"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  });
  writeFileSync(join(fixture, 'live.mjs'), compiled.outputText);
  execFileSync(process.execPath, ['live.mjs', resolve(process.argv[3])], {
    cwd: fixture,
    stdio: 'inherit',
  });
  console.log('Live verification passed using only the installed SDK tarball');
}
