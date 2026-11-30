# Fleetboard Reverse Shell Implementation

This document describes the implementation of reverse shell capabilities for Fleetboard, enabling secure command execution on infected machines through WebSocket connections.

## Overview

The implementation adds bidirectional communication capabilities to the Fleetboard agent, allowing the Fleetboard server to send commands to infected machines and receive responses. This enables secure reverse shell functionality for keylogger-infected machines.

## Key Components

### 1. Shared Package Schema Updates

The shared package was updated with new schema definitions for reverse shell communication:

- `ReverseShellCommandSchema`: Defines the structure for reverse shell commands sent from the server
- `ReverseShellResponseSchema`: Defines the structure for command responses sent back from the agent
- `ReverseShellSessionSchema`: Metadata for managing reverse shell sessions

### 2. Agent Implementation

The agent was modified to handle both regular commands and reverse shell commands:

- **Command Handling**: The agent now distinguishes between regular `AgentCommand` and `ReverseShellCommand` messages
- **WebSocket Message Processing**: Enhanced message parsing to handle different command types
- **Session Management**: Added basic session management for reverse shell operations

### 3. KeyLogger Integration

The KeyLogger project's `FleetboardClient` was updated to:
- Support sending reverse shell commands to the Fleetboard server
- Handle incoming WebSocket messages from the server
- Properly structure reverse shell command payloads

## Implementation Details

### Command Types

1. **Regular Commands**:
   ```json
   {
     "command": "ls",
     "args": ["-la"],
     "id": "command-123"
   }
   ```

2. **Reverse Shell Commands**:
   ```json
   {
     "type": "reverse-shell",
     "sessionId": "session-456",
     "command": "whoami",
     "args": [],
     "timeout": 30
   }
   ```

### Communication Flow

1. Fleetboard server connects to agent via WebSocket
2. Agent sends regular telemetry reports to server
3. Server sends reverse shell command to agent
4. Agent executes command and sends response back to server
5. Communication remains secure through existing WebSocket infrastructure

## Security Considerations

- All communication occurs over secure WebSocket connections
- Commands are properly validated using Zod schemas
- Command execution uses timeout mechanisms to prevent hanging
- Command responses include execution status and output

## Usage

### Sending Commands from Server

To send a reverse shell command from the Fleetboard server to an infected machine:

```typescript
// Send a reverse shell command
await fleetboardClient.sendReverseShellCommandAsync(
  "session-123",
  "ls",
  ["-la"]
);
```

### Handling Commands in Agent

The agent automatically handles incoming commands through the WebSocket connection:

```typescript
// When a reverse shell command is received:
{
  type: "reverse-shell",
  sessionId: "session-123",
  command: "ls",
  args: ["-la"]
}
```

## Future Enhancements

1. Implement true bidirectional reverse shell sessions with interactive input
2. Add session timeout and cleanup mechanisms
3. Implement proper command execution isolation and security
4. Add support for shell session management (piping, environment variables, etc.)
5. Add command history and logging for better audit trails

## Testing

The implementation includes comprehensive tests that verify:
- Regular command execution
- Reverse shell command handling
- WebSocket connection management
- Message parsing and validation
- Error handling for command execution failures

All tests pass successfully, confirming the implementation works as expected.