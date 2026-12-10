import { describe, expect, it } from 'vitest';
import { getBasePrefix, normalizePath, withBase } from '../hooks/useRouter';

describe('subpath-aware router helpers', () => {
  it('computes base prefix for root and subpath bases', () => {
    expect(getBasePrefix('/')).toBe('');
    expect(getBasePrefix('/restaurante_base/')).toBe('/restaurante_base');
    expect(getBasePrefix('/restaurante_base')).toBe('/restaurante_base');
  });

  it('builds hrefs with base prefix cleanly', () => {
    expect(withBase('/', '/')).toBe('/');
    expect(withBase('/carta', '/')).toBe('/carta');
    expect(withBase('/', '/restaurante_base/')).toBe('/restaurante_base/');
    expect(withBase('/carta', '/restaurante_base/')).toBe('/restaurante_base/carta');
    expect(withBase('/reservas', '/restaurante_base/')).toBe('/restaurante_base/reservas');
  });

  it('normalizes root and subpath routes including trailing slashes and unknown paths', () => {
    expect(normalizePath('/', '/')).toBe('/');
    expect(normalizePath('/carta/', '/')).toBe('/carta');
    expect(normalizePath('/desconhecido', '/')).toBe('/');

    expect(normalizePath('/restaurante_base', '/restaurante_base/')).toBe('/');
    expect(normalizePath('/restaurante_base/', '/restaurante_base/')).toBe('/');
    expect(normalizePath('/restaurante_base/carta', '/restaurante_base/')).toBe('/carta');
    expect(normalizePath('/restaurante_base/reservas/', '/restaurante_base/')).toBe('/reservas');
    expect(normalizePath('/restaurante_base/404', '/restaurante_base/')).toBe('/');
  });
});
