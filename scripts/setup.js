#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up AI Interviewer Platform...\n');

// Check if .env file exists
const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', '.env.example');

if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from .env.example...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ .env file created. Please update with your actual values.\n');
} else {
  console.log('✅ .env file already exists.\n');
}

// Install dependencies
console.log('📦 Installing dependencies...');

try {
  console.log('Installing root dependencies...');
  execSync('npm install', { stdio: 'inherit' });

  console.log('Installing server dependencies...');
  execSync('cd server && npm install', { stdio: 'inherit' });

  console.log('Installing client dependencies...');
  execSync('cd client && npm install', { stdio: 'inherit' });

  console.log('✅ All dependencies installed successfully.\n');
} catch (error) {
  console.error('❌ Error installing dependencies:', error.message);
  process.exit(1);
}

// Create necessary directories
console.log('📁 Creating necessary directories...');

const directories = [
  'server/logs',
  'server/uploads',
  'server/temp',
  'server/backups',
  'client/build',
  'nginx/ssl'
];

directories.forEach(dir => {
  const fullPath = path.join(__dirname, '..', dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`Created: ${dir}`);
  }
});

console.log('✅ Directories created.\n');

console.log('🎉 Setup completed successfully!');
console.log('\nNext steps:');
console.log('1. Update your .env file with actual values');
console.log('2. Set up your database (PostgreSQL)');
console.log('3. Run: npm run dev');
console.log('\nFor Docker setup, run: npm run docker:up');
