/**
 * One-shot cleanup: remove legacy Quintana Roo state, its orphan "destination"
 * documents, and the test draft created during permissions check.
 *
 * Safe to re-run — missing IDs are silently ignored.
 */

import { createClient } from '@sanity/client';
import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(process.cwd(), '.env.local') });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

// Ordered by dependency: leaves first, then refs, then root.
const LEAVES = [
  // Legacy tours
  '18deab3f-c7be-4578-b0de-ab3ac8af20cc',
  '29b6e7e1-786f-4ec9-b593-d612837d4cfe',
  '30227d06-edf9-4270-9588-adeedcc728cf',
  '6e488de4-a434-467d-bb4e-919313cf4758',
  '8c9b34e7-7b63-4b56-b8ef-4e72718d9899',
  // Legacy attractions
  '2815851f-a0b2-41d4-bbc5-a7c075837798',
  '29ac6acc-4c6b-4c97-9ca3-e30555bc71f6',
  '354d0f6d-a000-4b47-8812-fa6512433a1f',
  '5012b4e0-3ac4-456c-88e8-ffb599535d96',
  '56e6934b-3549-42ae-b217-b621d8bb5d00',
  '5a00f4df-496b-45f9-a203-542763ad83e6',
  '5aa0162d-9188-482a-b783-8e4503c1d43b',
  '5fb28ae6-121d-4d89-98ab-f9e5c87295cf',
  '6fd5eca6-5592-4ebc-a116-544ccdb8fa10',
  '901fbbe7-e0eb-4def-b0d8-3901dae25e5b',
  'b914ed55-0f9d-487c-bfb7-a0f6a3d082c4',
  'd9580fbe-0196-4f5c-8ec3-e57ae83c54c3',
  'eb5d5fb4-14c1-4b4b-bf19-2a3da272469d',
  'f83a508c-b98c-4b99-b207-d4238614b041',
  'fb886917-b3b8-46ec-80db-ab87cf811ad5',
  // Test draft from earlier permissions check
  'd864ec82-ddc4-47c6-b2d0-11517b4c5847',
];

const DESTINATIONS = [
  '2db721cf-d1f8-47dc-ae30-4235ae0b4a42',
  '4e22342c-8b66-49a1-a68f-63fff1c49b01',
  '5cde8c65-1e6c-4f36-90b5-b6ac8e9b5af9',
  '98fc50d5-7321-4796-9d50-f3b6bc918704',
  'b3c7a94b-49c8-42c7-adda-46b76342e9cd',
  'e680e9da-fe86-4880-8ebf-fd1bfc4f63d4',
  'f1b8e399-4bc9-4f09-a5d7-4d1fd588638a',
];

const ROOT = ['41400fca-0926-4857-a7f9-4be7f1a9a2ad'];

async function deleteBatch(label, ids) {
  console.log(`\n${label} (${ids.length})...`);
  const tx = client.transaction();
  ids.forEach((id) => {
    tx.delete(id);
    tx.delete(`drafts.${id}`);
  });
  try {
    await tx.commit({ visibility: 'async' });
    console.log(`  ✓ ${label} deleted`);
  } catch (err) {
    console.error(`  ✗ ${label} failed: ${err.message}`);
    throw err;
  }
}

async function run() {
  try {
    await deleteBatch('Leaves (tours + attractions + test draft)', LEAVES);
    await deleteBatch('Destinations (legacy type)', DESTINATIONS);
    await deleteBatch('Legacy Quintana Roo state', ROOT);
    console.log('\n✓ Cleanup complete');
  } catch {
    process.exit(1);
  }
}

run();
