/**
 * GitHub Pages 등 하위 경로(base) 배포 시 내부 경로를 안전하게 조합합니다.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') {
    return base ? `${base}/` : '/';
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/**
 * Date 객체를 한국어 표준 날짜 문자열(예: 2026. 12. 01)로 포맷팅합니다.
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}
