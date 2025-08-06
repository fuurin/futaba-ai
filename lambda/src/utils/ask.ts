import { getIntentName, getRequestType, type HandlerInput } from "ask-sdk-core"
import type { IntentRequest } from "ask-sdk-model"

export function isRequestType(handlerInput: HandlerInput, type: string) {
  return getRequestType(handlerInput.requestEnvelope) === type
}

export function isIntentRequestType(handlerInput: HandlerInput) {
  return isRequestType(handlerInput, "IntentRequest")
}

export function isIntentName(
  handlerInput: HandlerInput,
  name: string | string[],
) {
  if (Array.isArray(name)) {
    return name.includes(getIntentName(handlerInput.requestEnvelope))
  }

  return getIntentName(handlerInput.requestEnvelope) === name
}

export function getSlotValue(handlerInput: HandlerInput, slotName: string) {
  const intentRequest = handlerInput.requestEnvelope.request as IntentRequest

  const slots = intentRequest.intent.slots
  if (!slots) {
    throw new Error("slots is undefined in intent request.")
  }

  const slotValue = slots[slotName].value
  if (!slotValue) {
    throw new Error(
      `slot value of "${slotName}" is undefined in intent request.`,
    )
  }

  return slotValue
}

export function getSessionAttribute(
  handlerInput: HandlerInput,
  key: string,
): unknown {
  return handlerInput.attributesManager.getSessionAttributes()[key]
}

export function setSessionAttribute(
  handlerInput: HandlerInput,
  key: string,
  value: unknown,
) {
  const attributes = handlerInput.attributesManager.getSessionAttributes()
  attributes[key] = value
  handlerInput.attributesManager.setSessionAttributes(attributes)
}
