import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BUSINESS } from '../config/business';

function collectSourceFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(fullPath));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

describe('Single Source of Truth & BUSINESS completeness', () => {
  it('contains complete structured content in src/config/business.ts', () => {
    expect(BUSINESS.hero.phases).toHaveLength(4);
    expect(BUSINESS.manifesto.pillars).toHaveLength(3);
    expect(BUSINESS.kitchenTeam.members).toHaveLength(2);
    expect(BUSINESS.featuredDishes).toHaveLength(4);
    expect(BUSINESS.reviews.items).toHaveLength(3);
    expect(BUSINESS.tastingMenu.moments).toHaveLength(5);
    expect(BUSINESS.garrafeira.wines).toHaveLength(4);
    expect(BUSINESS.vouchers).toHaveLength(3);
    expect(BUSINESS.gallery).toHaveLength(6);
    expect(BUSINESS.producers).toHaveLength(3);
    expect(BUSINESS.occasions).toHaveLength(3);
    expect(BUSINESS.practicalInfo).toHaveLength(3);
    expect(BUSINESS.faq).toHaveLength(6);

    for (const item of BUSINESS.menuItems) {
      expect(item.image.src.length).toBeGreaterThan(0);
      expect(item.pairing.length).toBeGreaterThan(0);
      expect(item.origin.length).toBeGreaterThan(0);
    }

    for (const moment of BUSINESS.tastingMenu.moments) {
      expect(moment.image.src.length).toBeGreaterThan(0);
      expect(moment.pairing.length).toBeGreaterThan(0);
      expect(moment.origin.length).toBeGreaterThan(0);
    }

    for (const wine of BUSINESS.garrafeira.wines) {
      expect(wine.image.src.length).toBeGreaterThan(0);
      expect(wine.serviceTemp.length).toBeGreaterThan(0);
    }
  });

  it('has zero hardcoded business data or image URLs outside src/config/business.ts', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    const foldersToScan = ['components', 'pages', 'hooks', 'utils', 'context'];
    const files = [
      ...foldersToScan.flatMap((folder) => collectSourceFiles(path.join(srcRoot, folder))),
      path.join(srcRoot, 'App.tsx'),
    ].filter((f) => fs.existsSync(f));

    const forbiddenPatterns = [
      /images\.unsplash\.com/,
      /Maré\s*&\s*Brasa/,
      /516\s*842\s*910/,
      /Eduardo Burnay/,
      /261\s*862\s*410/,
      /912\s*480\s*320/,
      /mareebrasa\.pt/,
      /\bNIPC\b/,
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbiddenPatterns) {
        expect(content, `Hardcoded pattern ${pattern} found in ${file}`).not.toMatch(pattern);
      }
    }
  });
});
