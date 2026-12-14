import dayjs from 'dayjs';

export class DateFormatter {
  static formatDateToSlash(isoDate: string) {
    return dayjs(isoDate).format('DD/MM/YYYY');
  }
}
