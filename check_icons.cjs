const mod = require('D:/OneDrive/Desktop/MyPortfolio/node_modules/lucide-react');
const available = new Set(Object.keys(mod));
const fs = require('fs');
const content = fs.readFileSync('D:/OneDrive/Desktop/MyPortfolio/frontend/src/design-system/atoms/Icon.jsx', 'utf8');

const importMatch = content.match(/import\s*\{([^}]+)\}\s*from\s*["']lucide-react["']/);
if (!importMatch) { console.log('No import match'); process.exit(1); }

const imports = importMatch[1].split(',').map(s => s.trim());
const validImports = imports.filter(name => available.has(name));
const missing = imports.filter(name => !available.has(name));

console.log('Total imports:', imports.length);
console.log('Valid:', validImports.length);
console.log('Missing:', missing.length);
console.log('Missing list:', missing.join(', '));
console.log('\nValid imports:');
console.log(validImports.join(',\n'));
