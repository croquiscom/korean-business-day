export interface IKoreanHoliday {
    date: string;
    name: string;
    ymd: number;
}
/**
 * 휴일 여부를 반환합니다.
 * 실행 환경(서버, 브라우저)의 시간대와 무관하게 주어진 시각을 KST 기준 날짜로 판단합니다.
 * @param date 살펴볼 시각
 * @returns 휴일 여부
 */
export declare function isHoliday(date: Date): boolean;
/**
 * YYYYMMDD 형태의 숫자를 입력으로 받아 영업일 기준 n일 후를 반환합니다.
 * @param day_ymd 기준일(YYYYMMDD 형태의 숫자)
 * @param days_after n일 후
 * @returns 다음 영업일(YYYYMMDD 형태의 숫자)
 */
export declare function getNextKoreanBusinessDayYmd(day_ymd: number, days_after: number): number;
/**
 * YYYYMMDD 형태의 숫자를 입력으로 받아 영업일 기준 n일 전을 반환합니다.
 * @param day_ymd 기준일(YYYYMMDD 형태의 숫자)
 * @param days_before n일 전
 * @returns 이전 영업일(YYYYMMDD 형태의 숫자)
 */
export declare function getPreviousKoreanBusinessDayYmd(day_ymd: number, days_before: number): number;
/**
 * UTC 시간대의 Date 인스턴스를 입력으로 받아 영업일 기준 n일 후를 반환합니다.
 * @param date 기준일(UTC 시각)
 * @param days_after n일 후
 * @returns 다음 영업일(YYYYMMDD 형태의 숫자)
 */
export declare function getNextKoreanBusinessDayYmdByUtcDate(date: Date, days_after: number): number;
/**
 * UTC 시간대의 Date 인스턴스를 입력으로 받아 영업일 기준 n일 전을 반환합니다.
 * @param date 기준일(UTC 시각)
 * @param days_before n일 전
 * @returns 이전 영업일(YYYYMMDD 형태의 숫자)
 */
export declare function getPreviousKoreanBusinessDayYmdByUtcDate(date: Date, days_before: number): number;
/**
 * 지정된 기간 내의 공휴일 목록을 반환합니다.
 * 데이터가 없는 연도는 HOLIDAYS_FALLBACK을 참고합니다.
 * @param from_ymd 시작일(YYYYMMDD 형태의 숫자, 포함)
 * @param to_ymd 종료일(YYYYMMDD 형태의 숫자, 포함)
 * @returns 공휴일 목록 (날짜 오름차순)
 */
export declare function getKoreanHolidaysInRange(from_ymd: number, to_ymd: number): IKoreanHoliday[];
