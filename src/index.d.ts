export type UpperLower = 'upper' | 'lower'

export interface LabelsCvtToArchIndexFromFDIResult {
  labels: number[]
  upperlower: UpperLower
}

export declare function labels_cvt_to_arch_index_from_FDI(
  labels: ArrayLike<number>,
): LabelsCvtToArchIndexFromFDIResult

export declare function labels_cvt_to_FDI_from_arch_index(
  labels: ArrayLike<number>,
  upperlower: UpperLower,
): number[]

export declare function labels_to_colors_crown_unique(
  labels: ArrayLike<number>,
): number[][]