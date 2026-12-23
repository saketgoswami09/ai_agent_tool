import os from "os";
export const  TOOLS = [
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
    ]