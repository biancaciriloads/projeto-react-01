import { isValidFullName, createCertificateId } from './certificate';

describe('certificate identity details', () => {
  it('accepts a complete name with accents and compound surnames', () => {
    expect(isValidFullName('  Ana   Beatriz D’Ávila-Souza  ')).toBe(true);
  });

  it('rejects a single name, blank input, and names containing non-letter characters', () => {
    expect(isValidFullName('Bianca')).toBe(false);
    expect(isValidFullName('   ')).toBe(false);
    expect(isValidFullName('Ana 123')).toBe(false);
  });

  it('creates a display-only identifier tied to the completion year', () => {
    const cryptoMock = {
      getRandomValues: (bytes) => bytes.fill(15),
    };

    expect(
      createCertificateId('2026-07-01T12:00:00.000Z', cryptoMock),
    ).toBe('BC-2026-0F0F0F0F');
  });
});
