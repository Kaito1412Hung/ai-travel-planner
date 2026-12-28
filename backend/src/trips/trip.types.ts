export interface Trip {
  id: number;
  name: string;
  /** slug của điểm đến */
  city: string;
  cityName: string;
  /** Ảnh đại diện của điểm đến. null: nơi đó không còn địa điểm nào */
  coverPhoto: string | null;
  /** Dạng 2027-01-10 */
  startDate: string;
  endDate: string;
  people: number;
  note: string;
}
