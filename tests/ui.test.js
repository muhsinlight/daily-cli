import assert from 'node:assert/strict';
import test from 'node:test';
import chalk from 'chalk';
import { formatChange } from '../utils/ui.js';

chalk.level = 0;

test('formats gains, losses and unchanged prices', () => {
  assert.equal(formatChange('1.234'), '▲ +1.23%');
  assert.equal(formatChange('-2.5'), '▼ -2.50%');
  assert.equal(formatChange(0), '● 0.00%');
});
