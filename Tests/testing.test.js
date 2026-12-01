import { expect, test } from 'vitest'
import { sum } from './sum.js'
import { formatTime } from '../extension/formatTime.js'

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
