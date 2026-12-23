import readline from "readline";
import { llmClient, MODEL } from "./llm.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function runAgent(messages) {
  const response = await llmClient.chat.completions.create({
    messages: messages,
    model: MODEL,
  });
  console.log(response.choices[0].message.content);
}

async function main() {
  const messages = [
    {
      role: "system",
      content:
        "you are helpful assistant, Genie. You answer questions and help with tasks",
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
