import readline from "readline";
import { llmClient, MODEL } from "./llm.js";

import { TOOLS, runTool } from "./tools.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// run the agent in a loop until the user exits
async function runAgent(messages) {
  while (true) {
    const response = await llmClient.chat.completions.create({
      messages: messages,
      model: MODEL,
      tools: TOOLS,
    });
    const message = response.choices[0].message;
    messages.push(message);
    if (message.content) {
      console.log("Assistant", message.content);
    }
    const toolCalls = message.tool_calls ?? [];
    console.log("Tool calls", toolCalls.length);
    if (toolCalls.length === 0) return;
    {
      for (const toolCall of toolCalls) {
        const toolName = toolCall.function.name;
        console.log("Tool call:", toolName);

        const toolCalled = toolCall.id;
        let toolResponse;
        try {
          const toolArgs = JSON.parse(toolCall.function.arguments);
          toolResponse = await runTool(toolName, toolArgs);
        } catch (error) {
          toolResponse = { status: "error", message: error.message };
        }
        messages.push({
          role: "tool",
          content: JSON.stringify(toolResponse),
          name: toolName,
          tool_call_id: toolCalled,
        });
        console.log("TOOL result:", toolResponse);
      }
    }
  }
}

// function to run the agent and handle user input
async function main() {
  const messages = [
    {
      role: "system",
      content:
        "You are a helpful computer assistant, Genie. you can answer questions and help with the task to perform actions on the computer",
    },
  ];

  rl.question("ask anything:", async (userIpnut) => {
    messages.push({
      role: "user",
      content: userIpnut,
    });
    try {
      await runAgent(messages);
    } catch (error) {
      console.error("Agent error:", error.message);
    } finally {
      rl.close();
    }
  });
}

main();
