import os from "os";
export const TOOLS = [
  {
    type: "function",
    function: {
      name: "run_commands",
      description: `Run a command on the computer. The OS is ${os.platform()}`,
      parameters: {
        type: "object",
        properties: {
          command: {
            type: "string",
            description: `The command to run. keep in mind that os is ${os.platform()}`,
          },
        },
      },
    },
  },
];

async function runCommands(command) {
  return await new Promise((resolve, reject) => {
    const exec = require("child_process").exec;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(stdout + stderr);
    });
  });
}

export async function runTool(toolName, toolArges) {
  switch (toolName) {
    case "run_commands":
      return runCommands(toolArges.command);
    default:
      throw new Error(`Tool ${toolName} not found`);
  }
}
