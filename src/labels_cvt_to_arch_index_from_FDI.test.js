import { describe, expect, test } from 'vitest'
import { labels_cvt_to_arch_index_from_FDI } from './labels_cvt_to_arch_index_from_FDI.js'

describe('labels_cvt_to_arch_index_from_FDI', () => {
  test('converts upper FDI labels to arch_index labels and reports upper', () => {
    const labels = [11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28]

    const result = labels_cvt_to_arch_index_from_FDI(labels)

    expect(result).toEqual({
      labels: [9, 10, 11, 12, 13, 14, 15, 16, 8, 7, 6, 5, 4, 3, 2, 1],
      upperlower: 'upper',
    })
  })

  test('converts lower FDI labels to arch_index labels and reports lower', () => {
    const labels = [41, 42, 43, 44, 45, 46, 47, 48, 31, 32, 33, 34, 35, 36, 37, 38]

    const result = labels_cvt_to_arch_index_from_FDI(labels)

    expect(result).toEqual({
      labels: [9, 10, 11, 12, 13, 14, 15, 16, 8, 7, 6, 5, 4, 3, 2, 1],
      upperlower: 'lower',
    })
  })

  test('keeps 0 and unknown FDI labels as input', () => {
    const labels = [0, 11, 99, -1, 28]

    const result = labels_cvt_to_arch_index_from_FDI(labels)
    expect(result).toEqual({
      labels: [0, 9, 99, -1, 1],
      upperlower: 'upper',
    })
  })

  test('uses lower mapping when any label is greater than 28', () => {
    const labels = [31, 11]

    const result = labels_cvt_to_arch_index_from_FDI(labels)
    expect(result).toEqual({
      labels: [8, 11],
      upperlower: 'lower',
    })
  })

  test('does not mutate the input labels', () => {
    const labels = [11, 28, 0]

    labels_cvt_to_arch_index_from_FDI(labels)
    expect(labels).toEqual([11, 28, 0])
  })

  test('accepts typed arrays and returns a normal array in the labels field', () => {
    const labels = new Int8Array([11, 28, 0])

    const result = labels_cvt_to_arch_index_from_FDI(labels)
    expect(result).toEqual({
      labels: [9, 1, 0],
      upperlower: 'upper',
    })
    expect(Array.isArray(result.labels)).toBe(true)
  })
})