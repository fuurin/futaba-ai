import { type Content, GoogleGenAI } from "@google/genai"

export type GeminiTalkRole = "user" | "model"
export type GeminiTalkContent = {
  role: GeminiTalkRole
  message: string
}

export class GeminiClient {
  private ai: GoogleGenAI
  private model: string
  private temperature?: number
  private thinkingBudget?: number
  private contextPrompt?: string

  constructor(config: {
    apiKey: string
    model: string
    temperature?: number
    thinkingBudget?: number
    contextPrompt?: string
  }) {
    const { apiKey, model, temperature, thinkingBudget, contextPrompt } = config
    this.ai = new GoogleGenAI({ apiKey })
    this.model = model
    this.temperature = temperature
    this.thinkingBudget = thinkingBudget
    this.contextPrompt = contextPrompt
  }

  private convertTalkContent(talkContent: GeminiTalkContent): Content {
    return {
      role: talkContent.role,
      parts: [{ text: talkContent.message }],
    }
  }

  async talk(params: {
    talkContents: GeminiTalkContent[]
    responseSchema?: unknown
  }) {
    const { talkContents, responseSchema } = params
    const contentList: Content[] = talkContents.map(this.convertTalkContent)

    if (this.contextPrompt) {
      contentList.unshift(
        this.convertTalkContent({ role: "user", message: this.contextPrompt }),
      )
    }

    if (contentList[contentList.length - 1].role !== "user") {
      throw new Error("role in the last content must be user")
    }

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: contentList,
      config: {
        temperature: this.temperature,
        thinkingConfig: { thinkingBudget: this.thinkingBudget || 0 },
        responseMimeType: responseSchema ? "application/json" : undefined,
        responseSchema,
      },
    })

    const responseText = response.text

    if (!responseText) {
      return null
    }

    if (responseSchema) {
      return JSON.parse(responseText)
    } else {
      return responseText
    }
  }
}
