// This sample demonstrates handling intents from an Alexa skill using the Alexa Skills Kit SDK (v2).
// Please visit https://alexa.design/cookbook for additional examples on implementing slots, dialog management,
// session persistence, api calls, and more.
import Alexa from 'ask-sdk-core';

function messageWithEmotion(message, { emotion = "exited", intensity = "high" }) {
    return `<speak>
        <amazon:emotion name="${emotion}" intensity="${intensity}">
            ${message}
        </amazon:emotion>
    </speak>`;
}

const LaunchRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
    },
    handle(handlerInput) {
        const speakOutput = messageWithEmotion("こんにちは！私の名前は「双葉アイ」。よろしくね！");
        
        return handlerInput.responseBuilder
            .speak(speakOutput)
            //.reprompt('add a reprompt if you want to keep the session open for the user to respond')
            .getResponse();
    }
};

const TalkIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'TalkIntent';
    },
    async handle(handlerInput) {
        // session attibutesから会話履歴を取得
        // const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
        // const messages = sessionAttributes.messages || [];
        // console.log(`session messages: ${messages}`);

        // intentのmessageスロットから次のメッセージを取得
        let message = handlerInput.requestEnvelope.request.intent.slots.message.value;
        console.log(`message slot: ${message}`);

        // 会話履歴にメッセージを追加
        // messages.push(message);

        // geminiにこれまでの会話を渡して次の返答を得る
        // let geminiResponse = await talkToGemini({ messages })
        // console.log(`gemini response: ${geminiResponse}`);

        // 会話履歴にgeminiの返答を追加してsession attibutesに保存
        // if(geminiResponse) {
        //     messages.push(geminiResponse);
        //     sessionAttributes.messages = messages;
        //     handlerInput.attributesManager.setSessionAttributes(sessionAttributes);
        // }

        // ディスプレイ表示に対応している場合は、aplにメッセージを渡してやり取りを表示する
        // showTalkApl({
        //     handlerInput,
        //     messages: messages.map((message, index) => ({
        //         message: message,
        //         fromUser: index % 2 === 0
        //     }))
        // });

        // geminiの返答を発話する。repromptで、次の入力がないとき、次の発話を促す。
        return handlerInput.responseBuilder
            .speak(message)
            // .reprompt('続けて話しかけることもできます。終了する場合は、終了と言ってください。')
            // .withShouldEndSession(false)
            .getResponse();
    }
};

const HelpIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.HelpIntent';
    },
    handle(handlerInput) {
        const speakOutput = messageWithEmotion("AI美少女「双葉アイ」とお話しましょう！ アイ、好きな食べ物はなに？ のように話しかけてみてください。");

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};
const CancelAndStopIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && (Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.CancelIntent'
                || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.StopIntent');
    },
    handle(handlerInput) {
        const speakOutput = messageWithEmotion("お話してくれてありがとう、またね！");
        return handlerInput.responseBuilder
            .speak(speakOutput)
            .getResponse();
    }
};

/* *
 * FallbackIntent triggers when a customer says something that doesn’t map to any intents in your skill
 * It must also be defined in the language model (if the locale supports it)
 * This handler can be safely added but will be ignored in locales that do not support it yet 
 * */
const FallbackIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.FallbackIntent';
    },
    handle(handlerInput) {
        const speakOutput = 'すみません、分からなかったのでもう一度お願いします。';

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

/* *
 * SessionEndedRequest notifies that a session was ended. This handler will be triggered when a currently open 
 * session is closed for one of the following reasons: 1) The user says "exit" or "quit". 2) The user does not 
 * respond or says something that does not match an intent defined in your voice model. 3) An error occurs 
 * */
const SessionEndedRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'SessionEndedRequest';
    },
    handle(handlerInput) {
        // Any cleanup logic goes here.
        return handlerInput.responseBuilder.getResponse();
    }
};

// The intent reflector is used for interaction model testing and debugging.
// It will simply repeat the intent the user said. You can create custom handlers
// for your intents by defining them above, then also adding them to the request
// handler chain below.
const IntentReflectorHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest';
    },
    handle(handlerInput) {
        const intentName = Alexa.getIntentName(handlerInput.requestEnvelope);
        const speakOutput = `${intentName}を実行しました。`;

        return handlerInput.responseBuilder
            .speak(speakOutput)
            //.reprompt('add a reprompt if you want to keep the session open for the user to respond')
            .getResponse();
    }
};

// Generic error handling to capture any syntax or routing errors. If you receive an error
// stating the request handler chain is not found, you have not implemented a handler for
// the intent being invoked or included it in the skill builder below.
const ErrorHandler = {
    canHandle() {
        return true;
    },
    handle(handlerInput, error) {
        console.log(`~~~~ Error handled: ${error.stack}`);
        const speakOutput = "すみません、問題が発生しました。";

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

// The SkillBuilder acts as the entry point for your skill, routing all request and response
// payloads to the handlers above. Make sure any new handlers or interceptors you've
// defined are included below. The order matters - they're processed top to bottom.
export const handler = async (event, context) => {
    const skill = Alexa.SkillBuilders
        .custom()
        .addRequestHandlers(
            LaunchRequestHandler,
            HelpIntentHandler,
            CancelAndStopIntentHandler,
            TalkIntentHandler,
            FallbackIntentHandler,
            SessionEndedRequestHandler,
            IntentReflectorHandler, // make sure IntentReflectorHandler is last so it doesn't override your custom intent handlers
        )
        .addErrorHandlers(
            ErrorHandler,
        )
        .create();
    
    return skill.invoke(event, context);
};
