import { describe, expect, test } from 'vitest'
import { labels_cvt_to_FDI_from_arch_index } from './labels_cvt_to_FDI_from_arch_index.js'

describe('labels_cvt_to_FDI_from_arch_index', () => {
  test('converts upper arch_index labels to FDI labels', () => {
    const labels = [9, 10, 11, 12, 13, 14, 15, 16, 8, 7, 6, 5, 4, 3, 2, 1]

    const result = labels_cvt_to_FDI_from_arch_index(labels, 'upper')

    expect(result).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28])
  })

  test('converts lower arch_index labels to FDI labels', () => {
    const labels = [9, 10, 11, 12, 13, 14, 15, 16, 8, 7, 6, 5, 4, 3, 2, 1]

    const result = labels_cvt_to_FDI_from_arch_index(labels, 'lower')

    expect(result).toEqual([41, 42, 43, 44, 45, 46, 47, 48, 31, 32, 33, 34, 35, 36, 37, 38])
  })

  test('keeps 0 and unknown labels as input', () => {
    const labels = [0, 1, 99, -1, 16]

    const result = labels_cvt_to_FDI_from_arch_index(labels, 'upper')

    expect(result).toEqual([0, 28, 99, -1, 18])
  })

  test('no change for unsupported upperlower value', () => {
    const labels = [9, 1, 0]

    const result = labels_cvt_to_FDI_from_arch_index(labels, 'middle')

    expect(result).toEqual([9, 1, 0])
  })

  test('does not mutate the input labels', () => {
    const labels = [9, 1, 0]

    labels_cvt_to_FDI_from_arch_index(labels, 'lower')

    expect(labels).toEqual([9, 1, 0])
  })

  test('accepts typed arrays and returns a normal array', () => {
    const labels = new Int8Array([9, 1, 0])

    const result = labels_cvt_to_FDI_from_arch_index(labels, 'upper')

    expect(result).toEqual([11, 28, 0])
    expect(Array.isArray(result)).toBe(true)
  })
})