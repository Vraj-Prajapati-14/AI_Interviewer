#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');

console.log('🗄️ Running database migrations...\n');

try {
  // Change to server directory
  process.chdir(path.join(__dirname, '..', 'server'));

  // Run migrations
  console.log('Running Sequelize migrations...');
  execSync('npx sequelize-cli db:migrate', { stdio: 'inherit' });

  console.log('\n✅ Database migrations completed successfully!');
} catch (error) {
  console.error('❌ Error running migrations:', error.message);
  console.error('\nPlease ensure:');
  console.error('1. Database server is running');
  console.error('2. Database connection details are correct in .env');
  console.error('3. Database exists');
  process.exit(1);
}
