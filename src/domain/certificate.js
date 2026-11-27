export const isValidFullName = (value) => {
  if (typeof value !== 'string') {
    return false;
  }

  const parts = value.trim().replace(/\s+/g, ' ').split(' ');
  const validPart = /^\p{L}[\p{L}\p{M}]*(?:[-'’]\p{L}[\p{L}\p{M}]*)*$/u;
  return parts.length >= 2 && parts.every((part) => validPart.test(part));
};

export const createCertificateId = (
  completedAt,
  cryptoApi = typeof window === 'undefined' ? null : window.crypto,
  random = Math.random,
) => {
  const year = new Date(completedAt).getFullYear();
  let token;

  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
    token = cryptoApi.randomUUID().slice(0, 8);
  } else {
    const bytes = new Uint8Array(4);
    if (cryptoApi && typeof cryptoApi.getRandomValues === 'function') {
      cryptoApi.getRandomValues(bytes);
    } else {
      bytes.forEach((_, index) => {
        bytes[index] = Math.floor(random() * 256);
      });
    }
    token = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  return `BC-${year}-${token.toUpperCase()}`;
};
