import {
  TOOLTIP_ALIGNMENTS,
  TOOLTIP_SIDES
} from '@/constants/tooltip/tooltip-constants'

export const getTooltipPositions = (side, align, rect, offset) => {
  const positions = {
    top: '',
    bottom: '',
    left: '',
    right: '',
    transform: ''
  }
  if (side === TOOLTIP_SIDES.TOP) {
    positions.top = rect.bottom - rect.height - offset
    if (align === TOOLTIP_ALIGNMENTS.START) positions.left = rect.left
    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.left = rect.left + rect.width / 2
      positions.transform = 'translateX(-50%)'
    }
    if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.left = rect.right
      positions.transform = 'translateX(-100%)'
    }

    positions.transform += ' translateY(-100%)'
  } else if (side === TOOLTIP_SIDES.BOTTOM) {
    positions.top = rect.bottom + offset
    if (align === TOOLTIP_ALIGNMENTS.START) positions.left = rect.left
    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.left = rect.left + rect.width / 2
      positions.transform = 'translateX(-50%)'
    }
    if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.left = rect.right
      positions.transform = 'translateX(-100%)'
    }
  } else if (side === TOOLTIP_SIDES.LEFT) {
    positions.left = rect.left - offset
    positions.top = rect.top
    positions.transform = 'translateX(-100%)'
    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.top = rect.top + rect.height / 2
      positions.transform = 'translateY(-50%) translateX(-100%)'
    }
    if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.top = rect.bottom
      positions.transform = 'translateX(-100%) translateY(-100%)'
    }
  } else if (side === TOOLTIP_SIDES.RIGHT) {
    positions.left = rect.right + offset
    positions.top = rect.top
    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.top = rect.top + rect.height / 2
      positions.transform = 'translateY(-50%) '
    }
    if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.top = rect.bottom
      positions.transform = ' translateY(-100%)'
    }
  }

  return positions
}

export const getTooltipArrowPoitions = (side, align) => {
  const positions = {
    top: '',
    bottom: '',
    left: '',
    right: '',
    transform: '',
    margin: '2px'
  }

  if (side === TOOLTIP_SIDES.TOP) {
    positions.bottom = 0
    positions.transform = 'translateY(50%)'

    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.left = '50%'
      positions.transform = 'translateX(-50%) translateY(50%)'
    } else if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.right = 0
      positions.transform = 'translateX(-100%) translateY(50%)'
    }
  } else if (side === TOOLTIP_SIDES.BOTTOM) {
    positions.top = 0
    positions.transform = 'translateY(-50%)'
    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.left = '50%'
      positions.transform = 'translateX(-50%)'
    } else if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.right = 0
      positions.transform = 'translateX(-100%) translateY(50%)'
    }
  } else if (side === TOOLTIP_SIDES.LEFT) {
    positions.right = 0
    positions.transform = 'translateX(50%)'

    if (align === TOOLTIP_ALIGNMENTS.START) {
      positions.top = 0
    } else if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.top = '50%'
      positions.transform = 'translateX(50%) translateY(-50%)'
    } else if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.bottom = 0
      positions.transform = 'translateX(50%) translateY(-50%)'
    }
  } else if (side === TOOLTIP_SIDES.RIGHT) {
    positions.left = 0
    if (align === TOOLTIP_ALIGNMENTS.START) {
      positions.transform = 'translateX(-50%)'
      positions.top = 0
    }
    if (align === TOOLTIP_ALIGNMENTS.CENTER) {
      positions.top = '50%'
      positions.transform = 'translateX(-50%) translateY(-50%)'
    } else if (align === TOOLTIP_ALIGNMENTS.END) {
      positions.bottom = 0
      positions.transform = 'translateX(-50%) translateY(-50%)'
    }
  }

  return positions
}
