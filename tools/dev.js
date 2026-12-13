// npm run dev: build with drafts, serve, and rebuild when node --watch restarts this file.
import { build } from '../build.js';
import { serve } from './serve.js';
const res = await build({ drafts: true });
await serve('dist', 8787);
console.log(`Preview: http://localhost:8787${res.errors.length ? '  (build has errors, see above)' : ''}`);
