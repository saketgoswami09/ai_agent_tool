import os from "os";
import { exec } from "node:child_process"; 
import { promisify } from "node:util";

const execAsync = promisify(exec);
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
  try {
    const { stdout, stderr } = await execAsync(command);
    return {
      status: "success",
      stdout: stdout,
      stderr: stderr,
    };
  } catch (error) {
    console.error("Error running command:", error);
    throw error;
  }
}

export async function runTool(toolName, toolArges) {
  switch (toolName) {
    case "run_commands":
      return runCommands(toolArges.command);
    default:
      throw new Error(`Tool ${toolName} not found`);
  }
}
