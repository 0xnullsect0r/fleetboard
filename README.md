# Fleetboard Keylogger Enhancement

This project enhances Fleetboard to support reverse shell capabilities for keylogger-infected machines with improved security, robustness, and production readiness.

## Overview

Fleetboard is a self-hosted monitoring console for a fleet of XMR (XMRig) and XEL (SRBMiner) miners. This enhancement adds secure reverse shell capabilities that allow administrators to execute commands on keylogger-infected machines remotely.

## Key Features

- **Secure Reverse Shell**: Execute commands on infected machines over encrypted WebSocket connections
- **Session Management**: Automatic session tracking and cleanup with expiration
- **Command Validation**: Security measures to prevent command injection attacks
- **Production Ready**: Robust error handling, logging, and testing
- **Backward Compatible**: Maintains existing telemetry functionality

## Architecture

### Agent Side

The Fleetboard agent has been enhanced with:

1. **ReverseShellManager**: Manages reverse shell sessions with automatic cleanup
2. **WebSocket Integration**: Handles reverse shell commands and responses
3. **Security**: Command validation and session timeout management
4. **Logging**: Comprehensive logging for debugging and monitoring

### Client Side

The KeyLogger client now supports:

1. **Reverse Shell Command Sending**: Send reverse shell commands to the agent
2. **Command Response Handling**: Receive and process command responses
3. **WebSocket Integration**: Bidirectional communication with the Fleetboard server

## Security Features

- **Session-based Communication**: Each reverse shell session is tracked and managed
- **Command Validation**: Prevents command injection by validating input
- **Timeout Protection**: Commands automatically timeout to prevent hanging processes
- **Secure WebSocket**: All communication occurs over encrypted WebSocket connections

## Usage

### Starting a Reverse Shell Session

1. Connect to Fleetboard server
2. Send a reverse shell command using the FleetboardClient
3. The agent executes the command and returns results
4. Session is automatically cleaned up after inactivity

### Example Command Execution

```csharp
// Send a reverse shell command from the KeyLogger client
await fleetboardClient.SendReverseShellCommandAsync(
    sessionId: "session-123",
    command: "ls",
    args: new[] { "-la" }
);
```

## Implementation Details

### Session Management

Sessions are automatically managed with:
- Automatic cleanup every 10 minutes
- Activity tracking for session expiration
- Session state persistence during agent lifecycle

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

## Development Setup

### Prerequisites

- Node.js >= 22
- pnpm >= 12.14.0
- Bun >= 1.4.3

### Building

```bash
# Install dependencies
pnpm install

# Build the project
pnpm run build

# Run tests
pnpm run test
```

## CI/CD Pipeline

This project includes a GitHub Actions workflow for automated releases:

- Automatically builds and tests on every commit
- Publishes to npm when a new version tag is created (e.g., v1.2.3)
- Creates GitHub releases with build artifacts

## Contributing

Contributions are welcome! Please follow the existing code style and add tests for any new functionality.

## License

This project is licensed under the AGPL-3.0-only license.