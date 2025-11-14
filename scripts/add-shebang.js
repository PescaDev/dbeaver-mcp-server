#!/usr/bin/env node
import { readFileSync, writeFileSync, chmodSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const indexPath = join(__dirname, '..', 'dist', 'index.js');
const shebang = '#!/usr/bin/env node\n';

try {
  const content = readFileSync(indexPath, 'utf8');

  // Add shebang if it doesn't exist
  if (!content.startsWith('#!')) {
    writeFileSync(indexPath, shebang + content, 'utf8');
    console.log('Shebang added to dist/index.js');
  }

  // Make file executable (Unix-like systems only)
  try {
    chmodSync(indexPath, 0o755);
    console.log('Made dist/index.js executable');
  } catch (err) {
    // Silently fail on Windows where chmod might not work as expected
  }

  console.log('Build post-processing completed successfully');
} catch (err) {
  console.error('Error processing dist/index.js:', err.message);
  process.exit(1);
}
