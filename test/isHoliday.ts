import { describe, expect, test } from 'vitest';
import { isHoliday } from '../src/index.js';

function parse(str: string) {
  const y = Number(str.substr(0, 4));
  const m = Number(str.substr(4, 2));
  const d = Number(str.substr(6, 2));
  // KST 자정
  return new Date(Date.UTC(y, m - 1, d) - 9 * 60 * 60 * 1000);
}

test('토요일인 경우', () => {
  expect(isHoliday(parse('20200509'))).toEqual(true);
  expect(isHoliday(parse('20200516'))).toEqual(true);
});

test('일요일인 경우', () => {
  expect(isHoliday(parse('20200510'))).toEqual(true);
  expect(isHoliday(parse('20200517'))).toEqual(true);
});

test('공휴일인 경우', () => {
  expect(isHoliday(parse('20200505'))).toEqual(true);
  expect(isHoliday(parse('20200815'))).toEqual(true);
});

test('평일인 경우', () => {
  expect(isHoliday(parse('20200504'))).toEqual(false);
  expect(isHoliday(parse('20200506'))).toEqual(false);
  expect(isHoliday(parse('20200507'))).toEqual(false);
  expect(isHoliday(parse('20200508'))).toEqual(false);
});

test('실행 환경 시간대와 무관하게 KST 기준으로 판단', () => {
  // 2026-01-01(목, 신정)
  expect(isHoliday(new Date('2026-01-01T00:00:00+09:00'))).toEqual(true);
  expect(isHoliday(new Date('2026-01-01T20:00:00+09:00'))).toEqual(true);
  expect(isHoliday(new Date('2026-01-01T23:59:59+09:00'))).toEqual(true);
  // 2025-12-31(수) 23:59 KST
  expect(isHoliday(new Date('2025-12-31T23:59:59+09:00'))).toEqual(false);
  // 2026-01-02(금)
  expect(isHoliday(new Date('2026-01-02T00:00:00+09:00'))).toEqual(false);
  expect(isHoliday(new Date('2026-01-02T10:00:00+09:00'))).toEqual(false);
});

describe('다른 시간대로 표현된 시각이 입력된 경우 KST로 변환한 날짜로 판단', () => {
  // 2025-12-31(수) 평일, 2026-01-01(목) 신정, 2026-01-02(금) 평일, 2026-01-03(토)

  test('UTC', () => {
    // 2026-01-01 00:00 UTC = 2026-01-01 09:00 KST (신정)
    expect(isHoliday(new Date('2026-01-01T00:00:00Z'))).toEqual(true);
    // 2025-12-31 15:00 UTC = 2026-01-01 00:00 KST (신정)
    expect(isHoliday(new Date('2025-12-31T15:00:00Z'))).toEqual(true);
    // 2025-12-31 14:59:59 UTC = 2025-12-31 23:59:59 KST (평일)
    expect(isHoliday(new Date('2025-12-31T14:59:59Z'))).toEqual(false);
    // 2026-01-01 15:00 UTC = 2026-01-02 00:00 KST (평일) - UTC로는 신정이지만 KST로는 다음 날
    expect(isHoliday(new Date('2026-01-01T15:00:00Z'))).toEqual(false);
  });

  test('뉴욕(UTC-5)', () => {
    // 2025-12-31 10:00 EST = 2026-01-01 00:00 KST (신정) - 뉴욕으로는 평일이지만 KST로는 신정
    expect(isHoliday(new Date('2025-12-31T10:00:00-05:00'))).toEqual(true);
    // 2026-01-01 20:00 EST = 2026-01-02 10:00 KST (평일) - 뉴욕으로는 신정이지만 KST로는 평일
    expect(isHoliday(new Date('2026-01-01T20:00:00-05:00'))).toEqual(false);
    // 2026-01-02 10:00 EST = 2026-01-03 00:00 KST (토요일) - 뉴욕으로는 금요일이지만 KST로는 토요일
    expect(isHoliday(new Date('2026-01-02T10:00:00-05:00'))).toEqual(true);
  });

  test('키리바시(UTC+14)', () => {
    // 2026-01-02 04:59:59 (+14) = 2026-01-01 23:59:59 KST (신정) - 현지로는 평일이지만 KST로는 신정
    expect(isHoliday(new Date('2026-01-02T04:59:59+14:00'))).toEqual(true);
    // 2026-01-02 05:00 (+14) = 2026-01-02 00:00 KST (평일)
    expect(isHoliday(new Date('2026-01-02T05:00:00+14:00'))).toEqual(false);
  });

  test('같은 시각을 다른 시간대로 표현해도 결과가 같음', () => {
    // 모두 2026-01-01 23:30 KST (신정)
    const same_instants = [
      '2026-01-01T23:30:00+09:00',
      '2026-01-01T14:30:00Z',
      '2026-01-01T09:30:00-05:00',
      '2026-01-02T04:30:00+14:00',
      '2026-01-01T20:00:00+05:30',
    ];
    for (const str of same_instants) {
      expect(isHoliday(new Date(str))).toEqual(true);
    }
  });
});

test('2027년 대체공휴일', () => {
  // 설날 대체공휴일(화), 노동절·제헌절·광복절·개천절·한글날·성탄절 대체공휴일(월)
  for (const ymd of ['20270209', '20270503', '20270719', '20270816', '20271004', '20271011', '20271227']) {
    expect(isHoliday(parse(ymd))).toEqual(true);
  }
  // 대체공휴일 다음 날은 평일
  expect(isHoliday(parse('20270210'))).toEqual(false);
  expect(isHoliday(parse('20270720'))).toEqual(false);
});
