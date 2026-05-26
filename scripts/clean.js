import fs from 'fs';
import path from 'path';

const root = path.resolve('.');
const targets = ['test-results', 'reports/test-results', 'allure-results'];

for (const t of targets) {
  const p = path.join(root, t);
  if (fs.existsSync(p)) {
    console.log('Removing', p);
    try {
      fs.rmSync(p, { recursive: true, force: true });
    } catch (e) {
      console.error('Failed to remove', p, e);
    }
  }
}
console.log('Clean complete');
