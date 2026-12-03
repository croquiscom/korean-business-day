"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isHoliday = isHoliday;
exports.getNextKoreanBusinessDayYmd = getNextKoreanBusinessDayYmd;
exports.getPreviousKoreanBusinessDayYmd = getPreviousKoreanBusinessDayYmd;
exports.getNextKoreanBusinessDayYmdByUtcDate = getNextKoreanBusinessDayYmdByUtcDate;
exports.getPreviousKoreanBusinessDayYmdByUtcDate = getPreviousKoreanBusinessDayYmdByUtcDate;
exports.getKoreanHolidaysInRange = getKoreanHolidaysInRange;
const index_js_1 = require("./year_holidays/index.js");
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
/**
 * 주어진 시각을 KST 기준 벽시계 시각으로 옮긴 Date를 반환합니다.
 * 반환값은 UTC getter(getUTCFullYear 등)로만 읽어야 하며, 실행 환경의 시간대와 무관합니다.
 */
function toKstDate(date) {
    return new Date(new Date(date).getTime() + KST_OFFSET_MS);
}
function getYmdByDate(date) {
    return {
        day: date.getUTCDate(),
        month: date.getUTCMonth() + 1,
        year: date.getUTCFullYear(),
    };
}
function validateDayYmd(day_ymd) {
    if (!/^20[0-9][0-9](0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/.test(String(day_ymd))) {
        throw new Error(`invalid day_ymd: ${day_ymd}`);
    }
}
function getDateFromDayYmd(day_ymd) {
    validateDayYmd(day_ymd);
    // KST 기준 벽시계 시각(UTC getter로 읽음)
    return new Date(Date.UTC(Math.floor(day_ymd / 10000), Math.floor((day_ymd / 100) % 100) - 1, day_ymd % 100));
}
function getBusinessDay({ date, days_to_go, set_date_increased, }) {
    if (days_to_go < 1) {
        throw new Error(`second parameter value should be positive value`);
    }
    while (days_to_go) {
        date.setUTCDate(date.getUTCDate() + (set_date_increased ? 1 : -1));
        const day = date.getUTCDay();
        if (day === 0 || day === 6) {
            continue;
        }
        const ymd = getYmdByDate(date);
        const holiday_of_year = index_js_1.KOREAN_HOLIDAYS[ymd.year] ?? index_js_1.HOLIDAYS_FALLBACK;
        const holiday_of_month = holiday_of_year[ymd.month];
        if (!holiday_of_month) {
            throw new Error(`month ${ymd.month} data not exists`);
        }
        if (holiday_of_month[ymd.day]) {
            continue;
        }
        days_to_go--;
    }
    const result = getYmdByDate(date);
    return result.year * 10000 + result.month * 100 + result.day;
}
/**
 * 휴일 여부를 반환합니다.
 * 실행 환경(서버, 브라우저)의 시간대와 무관하게 주어진 시각을 KST 기준 날짜로 판단합니다.
 * @param date 살펴볼 시각
 * @returns 휴일 여부
 */
function isHoliday(date) {
    date = toKstDate(date);
    const day = date.getUTCDay();
    const ymd = getYmdByDate(date);
    const holiday_of_year = index_js_1.KOREAN_HOLIDAYS[ymd.year] ?? index_js_1.HOLIDAYS_FALLBACK;
    const holiday_of_month = holiday_of_year[ymd.month];
    const result = holiday_of_month?.[ymd.day] !== undefined;
    return day === 0 || day === 6 || result;
}
/**
 * YYYYMMDD 형태의 숫자를 입력으로 받아 영업일 기준 n일 후를 반환합니다.
 * @param day_ymd 기준일(YYYYMMDD 형태의 숫자)
 * @param days_after n일 후
 * @returns 다음 영업일(YYYYMMDD 형태의 숫자)
 */
function getNextKoreanBusinessDayYmd(day_ymd, days_after) {
    return getBusinessDay({
        date: getDateFromDayYmd(day_ymd),
        days_to_go: days_after,
        set_date_increased: true,
    });
}
/**
 * YYYYMMDD 형태의 숫자를 입력으로 받아 영업일 기준 n일 전을 반환합니다.
 * @param day_ymd 기준일(YYYYMMDD 형태의 숫자)
 * @param days_after n일 전
 * @returns 이전 영업일(YYYYMMDD 형태의 숫자)
 */
function getPreviousKoreanBusinessDayYmd(day_ymd, days_before) {
    return getBusinessDay({
        date: getDateFromDayYmd(day_ymd),
        days_to_go: days_before,
        set_date_increased: false,
    });
}
/**
 * UTC 시간대의 Date 인스턴스를 입력으로 받아 영업일 기준 n일 후를 반환합니다.
 * @param date 기준일(UTC 시각)
 * @param days_after n일 후
 * @returns 다음 영업일(YYYYMMDD 형태의 숫자)
 */
function getNextKoreanBusinessDayYmdByUtcDate(date, days_after) {
    return getBusinessDay({
        date: toKstDate(date),
        days_to_go: days_after,
        set_date_increased: true,
    });
}
/**
 * UTC 시간대의 Date 인스턴스를 입력으로 받아 영업일 기준 n일 전을 반환합니다.
 * @param date 기준일(UTC 시각)
 * @param days_after n일 전
 * @returns 이전 영업일(YYYYMMDD 형태의 숫자)
 */
function getPreviousKoreanBusinessDayYmdByUtcDate(date, days_before) {
    return getBusinessDay({
        date: toKstDate(date),
        days_to_go: days_before,
        set_date_increased: false,
    });
}
/**
 * 지정된 기간 내의 공휴일 목록을 반환합니다.
 * 데이터가 없는 연도는 HOLIDAYS_FALLBACK을 참고합니다.
 * @param from_ymd 시작일(YYYYMMDD 형태의 숫자, 포함)
 * @param to_ymd 종료일(YYYYMMDD 형태의 숫자, 포함)
 * @returns 공휴일 목록 (날짜 오름차순)
 */
function getKoreanHolidaysInRange(from_ymd, to_ymd) {
    validateDayYmd(from_ymd);
    validateDayYmd(to_ymd);
    if (from_ymd > to_ymd) {
        throw new Error(`from_ymd should not be greater than to_ymd`);
    }
    const result = [];
    const from_year = Math.floor(from_ymd / 10000);
    const to_year = Math.floor(to_ymd / 10000);
    for (let year = from_year; year <= to_year; year++) {
        const holidays_of_year = index_js_1.KOREAN_HOLIDAYS[year] ?? index_js_1.HOLIDAYS_FALLBACK;
        for (let month = 1; month <= 12; month++) {
            const holidays_of_month = holidays_of_year[month];
            if (!holidays_of_month) {
                continue;
            }
            for (const day_str in holidays_of_month) {
                const name = holidays_of_month[Number(day_str)];
                if (name == null) {
                    continue;
                }
                const day = Number(day_str);
                const ymd = year * 10000 + month * 100 + day;
                if (ymd < from_ymd || ymd > to_ymd) {
                    continue;
                }
                const day_m = `0${month}`.slice(-2);
                const day_d = `0${day}`.slice(-2);
                result.push({ date: `${year}-${day_m}-${day_d}`, name, ymd });
            }
        }
    }
    result.sort((a, b) => a.ymd - b.ymd);
    return result;
}
