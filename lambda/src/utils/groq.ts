import { Groq } from "groq-sdk"

// Groqの型定義はgroq-sdkからexportされていないが、openaiの型定義と互換性があるのでこちらを使う
import type { ChatCompletionRole } from "openai/resources/chat"

export type GroqTalkRole = Extract<
  ChatCompletionRole,
  "system" | "user" | "assistant"
>
export type GroqTalkContent = {
  role: GroqTalkRole
  message: string
}

export class GroqClient {
  private groq: Groq
  private model: string
  private retryCount: number
  private temperature?: number
  private contextPrompt?: string

  constructor(config: {
    apiKey: string
    model: string
    retryCount?: number
    temperature?: number
    contextPrompt?: string
  }) {
    const { apiKey, model, retryCount, temperature, contextPrompt } = config
    this.groq = new Groq({ apiKey })
    this.model = model
    this.retryCount = retryCount || 3
    this.temperature = temperature
    this.contextPrompt = contextPrompt
  }

  private convertTalkContent(talkContent: GroqTalkContent) {
    return { role: talkContent.role, content: talkContent.message }
  }

  async talk(params: {
    talkContents: GroqTalkContent[]
    responseSchema?: { [key: string]: unknown }
  }) {
    const { talkContents, responseSchema } = params
    const messages = talkContents.map(this.convertTalkContent)

    if (this.contextPrompt) {
      messages.unshift(
        this.convertTalkContent({
          role: "system",
          message: this.contextPrompt,
        }),
      )
    }

    if (messages[messages.length - 1].role !== "user") {
      throw new Error("role in the last content must be user")
    }

    // レート制限やJSONスキーマ通りのレスポンス生成に失敗する可能性があるので、retry処理を入れる
    let response = null
    for (let i = 0; i < this.retryCount; i++) {
      let fail = false
      response = await this.groq.chat.completions
        .create({
          model: this.model,
          messages: messages,
          temperature: this.temperature,
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "response",
              schema: responseSchema,
            },
          },
        })
        .catch((err) => {
          console.warn(
            `Error message: ${err.message} (attempt: ${i + 1}/${this.retryCount})`,
          )
          fail = true
        })

      if (!fail) {
        break
      }
    }

    // console.log(response)
    if (!response) {
      return null
    }

    const responseMessage = response.choices[0].message.content
    if (!responseMessage) {
      return null
    }

    if (responseSchema) {
      return JSON.parse(responseMessage)
    } else {
      return responseMessage
    }
  }
}
