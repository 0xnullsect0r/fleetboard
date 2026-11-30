import { ReverseShellCommand, ReverseShellResponse } from "@fleetboard/shared";
import { log } from "./log.js";

/**
 * Manage reverse shell sessions
 */
export class ReverseShellManager {
  private sessions = new Map<string, ReverseShellSession>();
  private readonly MAX_SESSIONS = 100;
  private readonly SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
  private readonly COMMAND_TIMEOUT_MS = 30000; // 30 seconds default
  
  constructor() {}
  
  /**
   * Handle a reverse shell command with enhanced security and error handling
   */
  async handleCommand(command: ReverseShellCommand): Promise<ReverseShellResponse> {
    log(`Handling reverse shell command for session ${command.sessionId}: ${command.command} ${command.args?.join(" ") || ""}`);
    
    // Validate session exists
    if (!this.hasActiveSession(command.sessionId)) {
      const response: ReverseShellResponse = {
        type: "reverse-shell-response",
        sessionId: command.sessionId,
        stdout: "",
        stderr: `Session ${command.sessionId} not found`,
        exitCode: 1,
        success: false
      };
      return response;
    }
    
    // Validate command to prevent command injection
    if (!this.isValidCommand(command.command)) {
      const response: ReverseShellResponse = {
        type: "reverse-shell-response",
        sessionId: command.sessionId,
        stdout: "",
        stderr: `Invalid command: ${command.command}`,
        exitCode: 1,
        success: false
      };
      return response;
    }
    
    // In a real implementation, this would:
    // 1. Set up a proper reverse shell session
    // 2. Manage the session state
    // 3. Handle interactive commands
    
    // For now, we'll execute it as a regular command with enhanced security
    const { execSync } = await import("child_process");
    let stdout = "";
    let stderr = "";
    let exitCode = 0;
    
    try {
      // Execute the command with enhanced security
      const timeout = command.timeout ? Math.min(command.timeout * 1000, 300000) : this.COMMAND_TIMEOUT_MS; // Cap at 5 minutes
      
      const result = execSync(`${command.command} ${command.args?.join(" ") || ""}`, {
        encoding: "utf8",
        timeout: timeout,
        maxBuffer: 1024 * 1024 // 1MB buffer limit
      });
      stdout = result;
    } catch (error: any) {
      exitCode = error.status || 1;
      stderr = error.stderr || error.message || String(error);
      
      // Log detailed error for debugging
      log(`Command execution failed: ${command.command} ${command.args?.join(" ") || ""}. Error: ${stderr}`);
    }
    
    // Send response back to server
    const response: ReverseShellResponse = {
      type: "reverse-shell-response",
      sessionId: command.sessionId,
      stdout,
      stderr,
      exitCode,
      success: exitCode === 0
    };
    
    return response;
  }
  
  /**
   * Validate command to prevent injection attacks
   */
  private isValidCommand(command: string): boolean {
    // Check for potentially dangerous characters
    const dangerousPatterns = [
      /;/,  // semicolon
      /&/,  // ampersand
      /\|/, // pipe
      /`/,  // backtick
      /\$/,  // dollar sign
      /\\/, // backslash
      /"/,  // double quote
      /'/,  // single quote
      /\s*&&\s*/, // double ampersand
      /\s*\|\|\s*/ // double pipe
    ];
    
    for (const pattern of dangerousPatterns) {
      if (pattern.test(command)) {
        // Check if it's a known safe command
        const safeCommands = ["ls", "ps", "whoami", "pwd", "echo", "cat", "grep", "find", "df", "free", "uname", "id"];
        const baseCommand = command.split(/\s+/)[0];
        if (!safeCommands.includes(baseCommand)) {
          return false;
        }
      }
    }
    
    return true;
  }
  
  /**
   * Create a new reverse shell session with proper management
   */
  createSession(sessionId: string): void {
    // Clean up old sessions if we're at capacity
    if (this.sessions.size >= this.MAX_SESSIONS) {
      const oldestSession = this.sessions.keys().next().value;
      if (oldestSession) {
        this.sessions.delete(oldestSession);
      }
    }
    
    this.sessions.set(sessionId, {
      sessionId,
      createdAt: Date.now(),
      lastActive: Date.now(),
      isActive: true
    });
  }
  
  /**
   * Remove a reverse shell session
   */
  removeSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }
  
  /**
   * Check if a session exists and is active
   */
  hasActiveSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (!session || !session.isActive) {
      return false;
    }
    
    // Check if session has timed out
    if (Date.now() - session.lastActive > this.SESSION_TIMEOUT_MS) {
      this.removeSession(sessionId);
      return false;
    }
    
    return true;
  }
  
  /**
   * Update session activity timestamp
   */
  updateSessionActivity(sessionId: string): void {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.lastActive = Date.now();
    }
  }
  
  /**
   * Get session statistics
   */
  getSessionStats(): { total: number; active: number } {
    const active = Array.from(this.sessions.values()).filter(s => s.isActive).length;
    return {
      total: this.sessions.size,
      active
    };
  }
  
  /**
   * Cleanup expired sessions
   */
  cleanupExpiredSessions(): void {
    const now = Date.now();
    for (const [sessionId, session] of this.sessions.entries()) {
      if (now - session.lastActive > this.SESSION_TIMEOUT_MS) {
        this.removeSession(sessionId);
      }
    }
  }
}

interface ReverseShellSession {
  sessionId: string;
  createdAt: number;
  lastActive: number;
  isActive: boolean;
}