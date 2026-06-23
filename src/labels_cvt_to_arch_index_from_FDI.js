const ARCH_INDEX = [9, 10, 11, 12, 13, 14, 15, 16, 8, 7, 6, 5, 4, 3, 2, 1]

const FDI_BY_UPPERLOWER = {
  upper: [11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28],
  lower: [41, 42, 43, 44, 45, 46, 47, 48, 31, 32, 33, 34, 35, 36, 37, 38],
}

function detectUpperlower(labels) {
  for(const label of labels){
    if (label > 30 && label < 50) {
      return 'lower'
    } else if (label > 10 && label < 30) {
      return 'upper'
    }
  }
  return 'lower'
}

function createFDIToArchIndexMap(upperlower) {
  const fdi = FDI_BY_UPPERLOWER[upperlower]

  return new Map(fdi.map((fdiLabel, index) => [fdiLabel, ARCH_INDEX[index]]))
}

/**
 * 將 FDI labelling 轉為 arch_index labelling。
 *
 * 與 Python 版 labels_cvt_to_arch_index_from_FDI 對齊：
 * - label 取得第 1 個是 upper 或 lower 的，就決定是 upper 還是 lower
 * - 原本想統計哪個最多，但這樣會降低效率
 * - 0 會維持為 0
 * - 不在所判定 upper/lower mapping 內的 label 會輸出 label
 *
 * @param {ArrayLike<number>} labels FDI labels
 * @returns {{ labels: number[], upperlower: 'upper' | 'lower' }} arch_index labels 與判定的上下顎
 */
export function labels_cvt_to_arch_index_from_FDI(labels) {
  const upperlower = detectUpperlower(labels)
  const fdiToArchIndex = createFDIToArchIndexMap(upperlower)

  return {
    labels: Array.from(labels, label => fdiToArchIndex.get(label) ?? label),
    upperlower,
  }
}