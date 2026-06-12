#!/usr/bin/env node
// Set config/brand.json githubOwner (and optionally buttondownUsername, x handle).
// Usage: node scripts/set-owner.mjs <githubOwner> [buttondownUsername] [xHandle]
import fs from 'node:fs';
import { BRAND_FILE } from './lib/paths.mjs';

const [owner, buttondown, x] = process.argv.slice(2);
if (!owner) {
  console.error('Usage: node scripts/set-owner.mjs <githubOwner> [buttondownUsername] [xHandle]');
  process.exit(1);
}

const brand = JSON.parse(fs.readFileSync(BRAND_FILE, 'utf8'));
brand.githubOwner = owner;
brand.siteUrl = brand.siteUrl?.includes('SET-AT-DEPLOY') ? brand.siteUrl : brand.siteUrl;
if (buttondown) brand.buttondownUsername = buttondown;
if (x) brand.social = { ...(brand.social || {}), x };

fs.writeFileSync(BRAND_FILE, JSON.stringify(brand, null, 2) + '\n');
console.log(`✓ Set githubOwner=${owner}${buttondown ? `, buttondown=${buttondown}` : ''}${x ? `, x=${x}` : ''} in config/brand.json`);
