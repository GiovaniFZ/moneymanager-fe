import { DateFormatter } from '../dateFormatter';

describe('DateFormatter', () => {
  it('should be able to format isodate correctly', () => {
    const date = '2026-12-14T13:22:27.392Z';
    const formatted = DateFormatter.formatDateToSlash(date);
    expect(formatted).toBe('14/12/2026');
  });
});
