
export interface ZodiacSign {
  name: string;
  symbol: string;
  dateRange: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  description: string;
}

export interface Month {
  value: number;
  name: string;
  days: number;
}
