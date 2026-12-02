// Texts over the 3D view (subtitles, title cards, labels, the legend of a result): the Electron app's painter, reused as it
// is so that the viewer and the videos of `soma render` look the same. This file only gives the Rust viewer one import path.
export { paintOverlay, resultColor, type OverlayContent } from '../../../app/src/renderer/overlay';
