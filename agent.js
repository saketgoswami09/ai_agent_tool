import readline from "readline";
import { llmClient, MODEL } from "./llm.js";

import { TOOLS } from "./tools.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function runAgent(messages) {
  const response = await llmClient.chat.completions.create({
    messages: messages,
    model: MODEL,
    tools: TOOLS,
  });
  if (response.choices[0].message.content) {
    console.log("Assitant", response.choices[0].message.content);
  }
  console.log("Tool calls", response.choices[0].message.tool_calls);
}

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
    await runAgent(messages);
    rl.close();
  });
}

main();
