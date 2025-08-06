import type { HandlerInput } from "ask-sdk-core"

export const isSupportAPL = (handlerInput: HandlerInput) => {
  const devise = handlerInput.requestEnvelope.context.System.device
  return devise?.supportedInterfaces["Alexa.Presentation.APL"]
}

export const renderAPL = (
  handlerInput: HandlerInput,
  token: string,
  document?: { [key: string]: unknown },
  datasources?: { [key: string]: unknown },
) => {
  handlerInput.responseBuilder.addDirective({
    type: "Alexa.Presentation.APL.RenderDocument",
    token: token,
    document: document,
    datasources: datasources,
  })
}

export const renderAplIfSupported = (
  handlerInput: HandlerInput,
  token: string,
  document?: { [key: string]: unknown },
  datasources?: { [key: string]: unknown },
) => {
  if (!isSupportAPL(handlerInput)) {
    return
  }

  renderAPL(handlerInput, token, document, datasources)
}
