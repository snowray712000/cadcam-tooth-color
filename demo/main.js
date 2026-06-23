import {
  labels_cvt_to_arch_index_from_FDI,
  labels_cvt_to_FDI_from_arch_index,
  labels_to_colors_crown_unique,
} from '../src/index.js'

const FDI_BY_JAW = {
  upper: [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28],
  lower: [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38],
}

const archView = document.querySelector('#arch-view')
const legend = document.querySelector('#legend')
const fdiOutput = document.querySelector('#fdi-output')
const archOutput = document.querySelector('#arch-output')
const roundtripOutput = document.querySelector('#roundtrip-output')
const jawButtons = document.querySelectorAll('.jaw-button')

let selectedJaw = 'upper'

function rgbToCss(rgb) {
  const [r, g, b] = rgb.map(channel => Math.round(channel * 255))
  return `rgb(${r} ${g} ${b})`
}

function rgbToText(rgb) {
  return rgb.map(channel => channel.toFixed(2)).join(', ')
}

function getToothTextColor(fdiLabel) {
  const quadrant = Math.floor(fdiLabel / 10)
  return quadrant === 1 || quadrant === 4 ? 'var(--lightText)' : 'var(--darkText)'
}

function renderArch(jaw) {
  const fdiLabels = FDI_BY_JAW[jaw]
  const { labels: archLabels } = labels_cvt_to_arch_index_from_FDI(fdiLabels)
  const colors = labels_to_colors_crown_unique(archLabels)
  const roundtripLabels = labels_cvt_to_FDI_from_arch_index(archLabels, jaw)

  archView.replaceChildren(
    ...fdiLabels.map((fdiLabel, index) => {
      const archIndex = archLabels[index]
      const tooth = document.createElement('article')
      tooth.className = 'tooth-card'
      tooth.style.background = rgbToCss(colors[index])
      tooth.style.setProperty('--toothTextColor', getToothTextColor(fdiLabel))
      tooth.innerHTML = `
        <div>
          <span>FDI</span>
          <strong>${fdiLabel}</strong>
          <span>arch ${archIndex}</span>
        </div>
      `
      return tooth
    }),
  )

  fdiOutput.textContent = JSON.stringify(fdiLabels)
  archOutput.textContent = JSON.stringify(archLabels)
  roundtripOutput.textContent = JSON.stringify(roundtripLabels)
}

function renderLegend() {
  const labels = Array.from({ length: 16 }, (_, index) => index + 1)
  const colors = labels_to_colors_crown_unique(labels)

  legend.replaceChildren(
    ...labels.map((label, index) => {
      const item = document.createElement('div')
      item.className = 'legend-item'
      item.innerHTML = `
        <div class="swatch" style="background: ${rgbToCss(colors[index])}"></div>
        <div>
          <strong>arch_index ${label}</strong>
          <span>RGB [${rgbToText(colors[index])}]</span>
        </div>
      `
      return item
    }),
  )
}

function setJaw(jaw) {
  selectedJaw = jaw
  jawButtons.forEach(button => {
    button.classList.toggle('is-active', button.dataset.jaw === selectedJaw)
  })
  renderArch(selectedJaw)
}

jawButtons.forEach(button => {
  button.addEventListener('click', () => setJaw(button.dataset.jaw))
})

renderLegend()
renderArch(selectedJaw)