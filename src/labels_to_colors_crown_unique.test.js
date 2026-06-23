import { describe, expect, test } from 'vitest'
import { labels_to_colors_crown_unique } from './labels_to_colors_crown_unique.js'

function expectRgbCloseTo(actual, expected) {
  expect(actual).toHaveLength(3)
  actual.forEach((value, index) => {
    expect(value).toBeCloseTo(expected[index], 12)
  })
}

describe('labels_to_colors_crown_unique', () => {
  test('maps -1 and 0 to background and gingiva colors', () => {
    const result = labels_to_colors_crown_unique([-1, 0])

    expect(result).toEqual([
      [0.2, 0.2, 0.2],
      [0.7, 0.7, 0.7],
    ])
  })

  test('maps 1-16 crown labels using the Python HSV order', () => {
    const result = labels_to_colors_crown_unique([1, 2, 8, 9, 16])

    expectRgbCloseTo(result[0], [0.75, 0.007500000000000007, 0.007500000000000007])
    expectRgbCloseTo(result[1], [0.007500000000000007, 0.75, 0.19312500000000005])
    expectRgbCloseTo(result[2], [0.007500000000000007, 0.19312500000000005, 0.75])
    expectRgbCloseTo(result[3], [0.0030000000000000027, 0.07725000000000001, 0.3])
    expectRgbCloseTo(result[4], [0.3, 0.0030000000000000027, 0.0030000000000000027])
  })

  test('maps 17-29 to default dark color except label 20', () => {
    const result = labels_to_colors_crown_unique([17, 19, 20, 21, 29])

    expect(result).toEqual([
      [0.2, 0.2, 0.2],
      [0.2, 0.2, 0.2],
      [0.9, 0.5, 0.5],
      [0.2, 0.2, 0.2],
      [0.2, 0.2, 0.2],
    ])
  })

  test('does not mutate the input labels', () => {
    const labels = [-1, 0, 1, 20]

    labels_to_colors_crown_unique(labels)

    expect(labels).toEqual([-1, 0, 1, 20])
  })

  test('accepts typed arrays and returns a normal array', () => {
    const labels = new Int8Array([-1, 0, 20])

    const result = labels_to_colors_crown_unique(labels)

    expect(result).toEqual([
      [0.2, 0.2, 0.2],
      [0.7, 0.7, 0.7],
      [0.9, 0.5, 0.5],
    ])
    expect(Array.isArray(result)).toBe(true)
  })

  test('returns color copies so callers cannot mutate the cached color table', () => {
    const first = labels_to_colors_crown_unique([20])
    first[0][0] = 0

    const second = labels_to_colors_crown_unique([20])

    expect(second).toEqual([[0.9, 0.5, 0.5]])
  })
})