import { jsPDF } from 'jspdf';
import { formatPercentage } from '../domain/scoring';

const certificateStatement = (name) =>
  `Certificamos que ${name} concluiu com aproveitamento satisfatório o Desafio de Conhecimentos em Biomedicina Estética da Clínica de Estética Bianca Cirilo, demonstrando conhecimentos teóricos nos níveis básico, intermediário e avançado.`;

const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR');

const createFilename = (name) => {
  const slug = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `certificado-bianca-cirilo-${slug || 'participante'}.pdf`;
};

export const buildCertificatePdf = ({
  name,
  correct,
  total,
  percentage,
  completedAt,
  certificateId,
}) => {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  const center = width / 2;

  pdf.setFillColor(251, 248, 244);
  pdf.rect(0, 0, width, height, 'F');
  pdf.setDrawColor(182, 152, 99);
  pdf.setLineWidth(0.7);
  pdf.rect(8, 8, width - 16, height - 16);
  pdf.setLineWidth(0.25);
  pdf.setDrawColor(215, 197, 159);
  pdf.rect(12, 12, width - 24, height - 24);

  pdf.setFillColor(164, 91, 104);
  pdf.circle(20, 20, 1.1, 'F');
  pdf.circle(width - 20, 20, 1.1, 'F');
  pdf.circle(20, height - 20, 1.1, 'F');
  pdf.circle(width - 20, height - 20, 1.1, 'F');

  pdf.setTextColor(127, 63, 75);
  pdf.setFont('times', 'bold');
  pdf.setFontSize(13);
  pdf.text('CLÍNICA DE ESTÉTICA BIANCA CIRILO', center, 30, { align: 'center' });

  pdf.setDrawColor(182, 152, 99);
  pdf.setLineWidth(0.35);
  pdf.line(85, 38, width - 85, 38);
  pdf.setFont('times', 'normal');
  pdf.setFontSize(26);
  pdf.setTextColor(53, 42, 42);
  pdf.text('Certificado de Conclusão', center, 56, { align: 'center' });

  const nameLines = pdf.splitTextToSize(name, width - 70);
  pdf.setFont('times', 'italic');
  pdf.setFontSize(20);
  pdf.setTextColor(127, 63, 75);
  const nameY = 76;
  pdf.text(nameLines, center, nameY, { align: 'center', lineHeightFactor: 1.1 });

  const statementY = nameY + nameLines.length * 8 + 5;
  pdf.setFont('times', 'normal');
  pdf.setFontSize(11);
  pdf.setTextColor(80, 71, 68);
  const statementLines = pdf.splitTextToSize(
    certificateStatement(name),
    width - 64,
  );
  pdf.text(statementLines, center, statementY, {
    align: 'center',
    lineHeightFactor: 1.35,
  });

  const metadataY = statementY + statementLines.length * 6 + 8;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(53, 42, 42);
  pdf.text(
    'DESAFIO DE CONHECIMENTOS EM BIOMEDICINA ESTÉTICA',
    center,
    metadataY,
    { align: 'center' },
  );
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.text(
    `Nota final: ${correct}/${total} · ${formatPercentage(percentage)}     Data de conclusão: ${formatDate(completedAt)}`,
    center,
    metadataY + 8,
    { align: 'center' },
  );

  const sealY = Math.min(metadataY + 21, height - 30);
  pdf.setDrawColor(182, 152, 99);
  pdf.setLineWidth(0.5);
  pdf.circle(center, sealY, 8);
  pdf.setFont('times', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(127, 63, 75);
  pdf.text('BC', center, sealY + 1, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.setTextColor(117, 109, 101);
  pdf.text(
    'Documento educacional. Não representa habilitação profissional, registro, acreditação ou autorização para procedimentos.',
    center,
    height - 19,
    { align: 'center', maxWidth: width - 50 },
  );
  pdf.text(`Código de emissão: ${certificateId}`, center, height - 14, {
    align: 'center',
  });

  return pdf;
};

export const downloadCertificatePdf = (certificate) => {
  const pdf = buildCertificatePdf(certificate);
  const filename = createFilename(certificate.name);
  pdf.save(filename);
  return filename;
};
