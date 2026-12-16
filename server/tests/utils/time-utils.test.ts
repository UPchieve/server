import { describe, it, expect } from 'vitest'
import {
  daysInMs,
  hoursInMs,
  hoursInSeconds,
  minutesInMs,
  minutesInSeconds,
  msInHours,
  secondsInMs,
} from '../../utils/time-utils'

describe('secondsInMs', () => {
  it.each([
    [0, 0],
    [1, 1000],
    [2, 2000],
  ])('Gives the correct value', (seconds, ms) => {
    expect(secondsInMs(seconds)).toEqual(ms)
  })
})

describe('minutesInMs', () => {
  it.each([
    [0, 0],
    [1, 1 * 60 * 1000],
    [2, 2 * 60 * 1000],
    [3, 3 * 60 * 1000],
  ])('Gives the correct value', (minutes, ms) => {
    expect(minutesInMs(minutes)).toEqual(ms)
  })
})

describe('hoursInMs', () => {
  it.each([
    [0, 0],
    [1, 1 * 60 * 60 * 1000],
    [2, 2 * 60 * 60 * 1000],
    [3, 3 * 60 * 60 * 1000],
  ])('Gives the correct value', (hours, ms) => {
    expect(hoursInMs(hours)).toEqual(ms)
  })
})

describe('minutesInSeconds', () => {
  it.each([
    [0, 0],
    [1, 1 * 60],
    [2, 2 * 60],
    [3, 3 * 60],
  ])('Gives the correct value', (minutes, seconds) => {
    expect(minutesInSeconds(minutes)).toEqual(seconds)
  })
})

describe('hoursInSeconds', () => {
  it.each([
    [0, 0],
    [1, 1 * 60 * 60],
    [2, 2 * 60 * 60],
  ])('Gives the correct value', (hours, seconds) => {
    expect(hoursInSeconds(hours)).toEqual(seconds)
  })
})

describe('daysInMs', () => {
  it.each([
    [1, 86_400_000],
    [2, 86_400_000 * 2],
    [0.5, 43_200_000],
    [14, 1_209_600_000],
  ])('Gives the correct value', (days, ms) => {
    expect(daysInMs(days)).toEqual(ms)
  })
})

describe('msInHours', () => {
  it.each([
    [1000, 1 / 60 / 60], // one sixtieth of an hour
    [1000 * 60 * 60, 1],
    [1000 * 90 * 60, 1.5],
  ])('Gives the correct value', (ms: number, minutes: number) => {
    expect(msInHours(ms)).toEqual(minutes)
  })
})
