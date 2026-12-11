import type Prosaic from '../src/index.js';
import type { ChartsCreateParams } from '../src/index.js';

/**
 * Create a chart with explicit reporting and the required system roles.
 * @param client - Authenticated Prosaic client for the selected workspace
 * @param accounts - Chart rows with reporting and system role choices for the selected workspace
 * @returns The created chart ID
 * @example
 * ```typescript
 * const chartId = await createChartWithSystemAccounts(client, accounts);
 * ```
 */
export async function createChartWithSystemAccounts(
  client: Prosaic,
  accounts: ChartsCreateParams['accounts'],
): Promise<string> {
  const { data: taxonomy } = await client.reportCategories.listForWorkspace();
  if (accounts.some((row) => row.isIncluded && (!row.groupKey || row.categoryKey === undefined))) {
    throw new Error('Choose a report group and explicit category for every included row');
  }
  const { data: chart } = await client.charts.create({
    name: 'Firm chart',
    expectedWorkspaceId: taxonomy.workspaceId,
    accounts,
  });
  if (chart.workspace.id !== taxonomy.workspaceId) {
    throw new Error('The created chart is in a different workspace than expected');
  }
  return chart.id;
}
