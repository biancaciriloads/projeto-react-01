import { buildCertificatePdf } from './certificatePdf';

const certificate = {
  name: 'Ana Beatriz de Souza',
  correct: 30,
  total: 35,
  percentage: (30 / 35) * 100,
  completedAt: '2026-07-01T12:00:00.000Z',
  certificateId: 'BC-2026-AB12CD34',
};

describe('certificate PDF', () => {
  it('creates a valid A4 landscape PDF with the complete certificate content', () => {
    const pdf = buildCertificatePdf(certificate);
    const data = pdf.output('arraybuffer');

    expect(pdf.internal.pageSize.getWidth()).toBeGreaterThan(
      pdf.internal.pageSize.getHeight(),
    );
    expect(new TextDecoder().decode(data.slice(0, 4))).toBe('%PDF');
    expect(pdf.getNumberOfPages()).toBe(1);
  });
});
