import { split } from '../src/money.js';
const shares = split(10, 3);
if (shares.reduce((a, b) => a + b, 0) > 10) throw new Error('shares add up to more than the total');
