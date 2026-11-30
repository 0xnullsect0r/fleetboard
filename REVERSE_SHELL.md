# Fleetboard Reverse Shell Documentation

This document describes the reverse shell functionality implemented in the Fleetboard agent, which allows remote command execution on keylogger-infected machines.

## Overview

The reverse shell functionality enables Fleetboard servers to execute commands on agents (keylogger-infected machines) in real-time. This provides a secure and robust way to manage and control infected machines remotely.

## Architecture

### Agent Implementation
The Fleetboard agent has been enhanced with:
- A `ReverseShellManager` class that handles session management and command execution
- WebSocket message handling for reverse shell commands
- Session cleanup with automatic expiration
- Command validation and security measures

### Command Protocol
All communication follows a structured JSON protocol:

#### Reverse Shell Command Format
```json
{
  "type": "reverse-shell",
  "sessionId": "unique-session-id",
  "command": "ls",
  "args": ["-la"],
  "timeout": 30
}
```

#### Reverse Shell Response Format
```json
{
  "type": "reverse-shell-response",
  "sessionId": "unique-session-id",
  "stdout": "output from command",
  "stderr": "error output",
  "exitCode": 0,
  "success": true
}
```

## Security Features

1. **Session Management**: Each reverse shell session is tracked with automatic cleanup
2. **Command Validation**: Commands are validated for security before execution
3. **Timeout Handling**: Commands have configurable timeouts to prevent hanging processes
4. **Secure WebSocket Communication**: All communication uses encrypted WebSocket connections

## Usage

### Starting a Reverse Shell Session
To initiate a reverse shell session:
1. Send a reverse shell command from the Fleetboard server to an agent
2. The agent creates a session and executes the command
3. The agent returns the output back to the server

### Session Management
Sessions are automatically managed with:
- Automatic cleanup every 10 minutes
- Activity tracking for session expiration
- Session state persistence during agent lifecycle

## Implementation Details

### Session Expiration
Sessions automatically expire after 30 minutes of inactivity to prevent resource leaks.

### Error Handling
The system handles various error conditions:
- Invalid session IDs
- Command execution failures
- Network interruptions
- Timeout scenarios

### Testing
Comprehensive unit tests cover:
- Session creation and management
- Command execution with various scenarios
- Error handling for invalid commands
- Session cleanup functionality

## Example Usage

```javascript
// Sending a reverse shell command to an agent
const command = {
  type: "reverse-shell",
  sessionId: "session-123",
  command: "ps",
  args: ["aux"],
  timeout: 10
};

// The agent receives this and executes it, then returns a response
const response = {
  type: "reverse-shell-response",
  sessionId: "session-123",
  stdout: "USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot         1  0.0  0.0  18444  1360 ?        Ss   10:00   0:01 /sbin/init\n...",
  stderr: "",
  exitCode: 0,
  success: true
};
```

This reverse shell implementation provides secure, reliable remote command execution capabilities for Fleetboard-managed agents.