let rgbsUnique = null

function hsvToRgb(h, s, v) {
  const i = Math.floor(h * 6)
  const f = h * 6 - i
  const p = v * (1 - s)
  const q = v * (1 - f * s)
  const t = v * (1 - (1 - f) * s)

  switch (i % 6) {
    case 0:
      return [v, t, p]
    case 1:
      return [q, v, p]
    case 2:
      return [p, v, t]
    case 3:
      return [p, q, v]
    case 4:
      return [t, p, v]
    case 5:
      return [v, p, q]
    default:
      return [0, 0, 0]
  }
}

function generateLabels17To29() {
  const colors = Array.from({ length: 13 }, () => [0.2, 0.2, 0.2])
  colors[3] = [0.9, 0.5, 0.5]
  return colors
}

function createRgbsUnique() {
  const h = Array.from({ length: 8 }, (_, index) => (1.0 / 8.0) * index)
  const s = 0.99
  const v = [0.75, 0.30]

  const rgb = v.flatMap(vi => h.map(hi => hsvToRgb(hi, s, vi)))
  const order1 = [0, 3, 6, 1, 4, 7, 2, 5, 13, 10, 15, 12, 9, 14, 11, 8]
  const orderedRgb = order1.map(index => rgb[index])

  return [
    [0.2, 0.2, 0.2],
    [0.7, 0.7, 0.7],
    ...orderedRgb,
    ...generateLabels17To29(),
  ]
}

/**
 * 將 crown label 轉成 unique RGB color。
 *
 * 與 Python 版 labels_to_colors_crown_unique 對齊：
 * - -1 為深灰色
 * - 0 為牙齦灰色
 * - 1-16 使用 HSV 產生後依 order1 重新排序
 * - 17-29 預設深灰色，20 為紅色系
 *
 * @param {ArrayLike<number>} labels crown labels
 * @returns {number[][]} RGB colors
 */
export function labels_to_colors_crown_unique(labels) {
  if (rgbsUnique === null) {
    rgbsUnique = createRgbsUnique()
  }

  return Array.from(labels, label => rgbsUnique[label + 1].slice())
}