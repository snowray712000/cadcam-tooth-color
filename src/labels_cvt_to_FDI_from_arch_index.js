const ARCH_INDEX = [9, 10, 11, 12, 13, 14, 15, 16, 8, 7, 6, 5, 4, 3, 2, 1]

const FDI_BY_UPPERLOWER = {
  upper: [11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28],
  lower: [41, 42, 43, 44, 45, 46, 47, 48, 31, 32, 33, 34, 35, 36, 37, 38],
}

function createArchIndexToFDIMap(upperlower) {
  const fdi = FDI_BY_UPPERLOWER[upperlower]
  if (!fdi) return new Map()

  return new Map(ARCH_INDEX.map((archIndex, index) => [archIndex, fdi[index]]))
}

/**
 * 將 arch_index labelling 轉成 FDI labelling。
 *
 * 與 Python 版 labels_cvt_to_FDI_from_arch_index 對齊：
 * - 0 會維持為 0
 * - 不在 mapping 內的 label 會輸出 label
 * - upperlower 不是 upper/lower 時，所有 label 會輸出 label
 *
 * @param {ArrayLike<number>} labels arch_index labels
 * @param {'upper' | 'lower'} upperlower 上顎或下顎
 * @returns {number[]} FDI labels
 */
export function labels_cvt_to_FDI_from_arch_index(labels, upperlower) {
  const archIndexToFDI = createArchIndexToFDIMap(upperlower)

  return Array.from(labels, label => archIndexToFDI.get(label) ?? label)
}