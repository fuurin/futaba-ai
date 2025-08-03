import { SkillBuilders } from "ask-sdk-core"
import type { Handler } from "aws-lambda"
import ErrorHandler from "@/handlers/error"
import CancelAndStopIntentHandler from "@/handlers/request/intent/cancelAndStop"
import FallbackIntentHandler from "@/handlers/request/intent/fallback"
import HelpIntentHandler from "@/handlers/request/intent/help"
import TalkIntentHandler from "@/handlers/request/intent/talk"
import LaunchRequestHandler from "@/handlers/request/launch"
import SessionEndedRequestHandler from "@/handlers/request/sessionEnded"

// The SkillBuilder acts as the entry point for your skill, routing all request and response
// payloads to the handlers above. Make sure any new handlers or interceptors you've
// defined are included below. The order matters - they're processed top to bottom.
export const handler: Handler = async (event, context) => {
  const skill = SkillBuilders.custom()
    .addRequestHandlers(
      LaunchRequestHandler,
      HelpIntentHandler,
      CancelAndStopIntentHandler,
      TalkIntentHandler,
      FallbackIntentHandler,
      SessionEndedRequestHandler,
    )
    .addErrorHandlers(ErrorHandler)
    .create()

  return skill.invoke(event, context)
}
