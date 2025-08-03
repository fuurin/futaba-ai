type Emotion = "excited" | "disappointed"
type Intensity = "low" | "medium" | "high"

export function messageWithEmotion(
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
