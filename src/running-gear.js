// Metres, in the vehicle frame. Positive steer turns towards the right.
export const tyreRadius = 0.323
export const axles = [1.29, -1.51]
export const halfTrack = 0.77
const wheelbase = axles[0] - axles[1]
export function steerAt(angle, longitudinal, lateral) {
  if (longitudinal < 0) return 0
  const curvature = Math.tan(angle) / wheelbase
  return Math.atan((wheelbase * curvature) / (1 - lateral * curvature))
}
