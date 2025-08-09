export const emotions = ["excited", "disappointed"] as const
export const intensities = ["low", "medium", "high"] as const

export type Emotion = (typeof emotions)[number]
export type Intensity = (typeof intensities)[number]

export function speechWithEmotion(
  message: string,
  emotion?: Emotion,
  intensity?: Intensity,
) {
  return `<speak>
    <amazon:emotion name="${emotion || "excited"}" intensity="${intensity || "medium"}">
      ${message}
    </amazon:emotion>
  </speak>`
}
