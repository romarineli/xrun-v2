// utils/getSubdomain.ts
export const getSubdomain = () => {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  return host.split('.')[0];
};