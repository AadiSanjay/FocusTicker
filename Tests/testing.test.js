import { expect, test, vi } from 'vitest'
import { sum } from './sum.js'
import { formatTime } from '../extension/formatTime.js'
import { getTrackedDomain } from '../extension/getTrackedDomain.js'
import { getLocalDate } from '../extension/getLocalDate.js'

test('domains come out correctly', () => {
  expect(getTrackedDomain("www.youtube.com")).toBe("youtube.com")
  expect(getTrackedDomain("www.tiktok.com")).toBe("tiktok.com")
  expect(getTrackedDomain("www.quizlet.com")).toBe(null)
  expect(getTrackedDomain("www.prarielearn.com")).toBe(null)
  expect(getTrackedDomain("www.pinterest.com")).toBe("pinterest.com")
  expect(getTrackedDomain("m.youtube.com")).toBe("youtube.com")
  expect(getTrackedDomain("chrome://extensions")).toBe(null)
  expect(getTrackedDomain("youtube.com")).toBe("youtube.com")
  expect(getTrackedDomain("www.getfreestreamsyoutube.com")).toBe(null)
  expect(getTrackedDomain("www.getfreestreamsyoutube.com")).toBe(null)
  expect(getTrackedDomain("ithinkthisisyoutube.comheheh.org")).toBe(null)
})


test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3)
})

test('Format time returns correct format', () => {
  expect(formatTime(65.5)).toBe("01:06")
  expect(formatTime(-100)).toBe("--:--")
  expect(formatTime(120)).toBe("02:00")
  expect(formatTime(600)).toBe("10:00")
  expect(formatTime(0)).toBe("00:00")
  expect(formatTime(3600)).toBe("60:00")
  expect(formatTime(1/0)).toBe("--:--")
})

test('Date conversion is accurate', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-12-01T10:00:00'));
  expect(getLocalDate()).toBe("2026-12-01")
  vi.setSystemTime(new Date('2026-12-01T23:59:59'));
  expect(getLocalDate()).toBe("2026-12-01")
  vi.setSystemTime(new Date('2026-12-02T00:00:00'));
  expect(getLocalDate()).toBe("2026-12-02")
  vi.useRealTimers()
  
})
