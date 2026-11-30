import { AgentCommand, CommandResponse } from "@fleetboard/shared";
import { log } from "./log.js";

/**
 * Execute a command on the local system
 */
export async function executeCommand(command: AgentCommand): Promise<CommandResponse> {
  try {
    // For now, we'll implement a basic command execution
    // In a real implementation, this would use child_process or similar
    
    log(`Executing command: ${command.command} ${command.args?.join(" ") || ""}`);
    
    // Simple command execution - in production, you'd want to handle
    // various shells, security restrictions, etc.
    const { execSync } = await import("child_process");
    
    let stdout = "";
    let stderr = "";
    let exitCode = 0;
    
    try {
      // For shell commands, we'll execute with bash/shell
      if (command.command.startsWith("/")) {
        // If it's a direct path to an executable
        const result = execSync(command.command + " " + (command.args?.join(" ") || ""), {
          encoding: "utf8",
          timeout: (command.timeout || 30) * 1000,
        });
        stdout = result;
      } else {
        // For shell commands, we'll use sh -c
        const result = execSync(`sh -c "${command.command} ${command.args?.join(" ") || ""}"`, {
          encoding: "utf8",
          timeout: (command.timeout || 30) * 1000,
        });
        stdout = result;
      }
    } catch (error: any) {
      exitCode = error.status || 1;
      stderr = error.stderr || error.message || String(error);
    }
    
    return {
      commandId: command.id,
      stdout,
      stderr,
      exitCode,
      success: exitCode === 0
    };
  } catch (error) {
    log(`Command execution failed: ${String(error)}`);
    return {
      commandId: command.id,
      stdout: "",
      stderr: String(error),
      exitCode: 1,
      success: false
    };
  }
}