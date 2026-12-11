// Links externos abrem em nova aba; páginas do próprio portfólio (ex.: /popeyes) abrem na mesma.
export const linkAttrs = url =>
  /^https?:\/\//.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
