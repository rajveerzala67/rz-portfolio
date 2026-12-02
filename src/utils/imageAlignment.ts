export interface DrawRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Computes a pixel-locked draw rectangle for both the human and helmet
 * studio portraits so they share exact coordinates regardless of viewport size.
 * Anchors the bottom of the portrait cleanly to the stage floor while keeping
 * the top of the helmet clear of the subtle top navigation bar.
 */
export function computeAlignedImageRect(
  stageWidth: number,
  stageHeight: number,
  imageWidth: number,
  imageHeight: number,
  isMobileLayout: boolean
): DrawRect {
  if (stageWidth <= 0 || stageHeight <= 0 || imageWidth <= 0 || imageHeight <= 0) {
    return { x: 0, y: 0, width: stageWidth, height: stageHeight };
  }

  const maxHeightRatio = isMobileLayout ? 0.68 : 0.91;
  const maxWidthRatio = isMobileLayout ? 1.06 : 0.96;

  const scaleByHeight = (stageHeight * maxHeightRatio) / imageHeight;
  const scaleByWidth = (stageWidth * maxWidthRatio) / imageWidth;
  const scale = isMobileLayout
    ? Math.min(scaleByWidth, scaleByHeight * 1.15)
    : Math.min(scaleByHeight, scaleByWidth);

  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;
  const x = (stageWidth - drawWidth) * 0.5;
  // On mobile leave room at the bottom for the compact driver HUD dock (~205px);
  // on desktop anchor flush to the bottom edge so torso/suit sits naturally.
  const bottomMargin = isMobileLayout ? Math.min(stageHeight * 0.24, 206) : 0;
  const y = stageHeight - drawHeight - bottomMargin;

  return {
    x,
    y: Math.max(y, isMobileLayout ? 56 : stageHeight * 0.06),
    width: drawWidth,
    height: drawHeight,
  };
}

