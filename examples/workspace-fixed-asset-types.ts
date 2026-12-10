import Prosaic from '../src/index.js';

const apiKey = process.env.PROSAIC_API_KEY;
if (!apiKey) throw new Error('Set PROSAIC_API_KEY');
const client = new Prosaic(apiKey, { baseUrl: process.env.PROSAIC_BASE_URL });

// A workspace asset type names its accounts by code, so one definition works
// for every entity on the chart templates it is assigned to.
const { data: charts } = await client.charts.list();
const standard = charts.find((chart) => chart.name === 'Standard NZ');
if (!standard) throw new Error('Create a Standard NZ chart template first');

const { data: created } = await client.workspaceFixedAssetTypes.create({
  name: 'Motor Vehicles',
  depreciationMethod: 'diminishing_value',
  depreciationRate: 30,
  assetAccountCode: '1300',
  accumulatedDepreciationAccountCode: '1310',
  depreciationExpenseAccountCode: '5100',
  privateUseAccountCode: null,
  templateIds: [standard.id],
  // Copy it into entities already on the template, not just new ones.
  applyToExistingEntities: true,
});

// Entities missing one of the account codes, or already holding a type with
// the same name or asset account, are skipped rather than failing the call.
console.log(created.id, created.applied);

// Deleting stops the type reaching new entities. Types already copied into
// entities, and the assets using them, stay as they are.
const { data: types } = await client.workspaceFixedAssetTypes.list();
const retired = types.find((type) => type.name === 'Office Furniture');
if (retired) await client.workspaceFixedAssetTypes.del(retired.id);
