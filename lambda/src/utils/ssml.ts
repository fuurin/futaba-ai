export const emotions = ["excited", "disappointed"]
export const intensities = ["low", "medium", "high"]

export type Emotion = (typeof emotions)[number]
export type Intensity = (typeof intensities)[number]

export function speechWithEmotion(
  message: string,
  emotion: Emotion = "excited",
  intensity: Intensity = "high",
) {
  return `<speak>
    <amazon:emotion name="${emotion}" intensity="${intensity}">
      ${message}
    </amazon:emotion>
  </speak>`
}
