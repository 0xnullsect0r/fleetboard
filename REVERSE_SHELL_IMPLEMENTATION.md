# Reverse Shell Implementation Details

This document provides detailed information about the reverse shell implementation in Fleetboard.

## Architecture Overview

The reverse shell functionality is implemented in two main components:

1. **Agent Side** (`packages/agent`)
2. **Client Side** (`KeyLogger` project)

## Agent Implementation

### Core Components

1. **ReverseShellManager** (`packages/agent/src/reverse-shell.ts`)
   - Manages reverse shell sessions
   - Handles command execution with timeouts
   - Implements automatic session cleanup
   - Provides session statistics and monitoring

2. **Command Processing** (`packages/agent/src/agent.ts`)
   - Enhanced WebSocket message handling
   - Session creation and management
   - Command validation and security
   - Response handling and transmission

3. **Schema Definitions** (`packages/shared/src/schemas.ts`)
   - Comprehensive Zod schemas for reverse shell commands
   - Type safety for all communication protocols
   - Validation of command parameters

### Key Features

#### Session Management
- Sessions are automatically created when commands arrive
- Automatic cleanup every 10 minutes
- Activity tracking to prevent stale sessions
- Session statistics tracking

#### Security
- Command input validation to prevent injection attacks
- Timeout protection for all commands
- Session-based access control
- Secure WebSocket communication

#### Error Handling
- Comprehensive error handling for command execution
- Graceful session cleanup on errors
- Detailed logging for debugging
- Response generation with execution status

## Client Implementation

### Enhanced FleetboardClient (`KeyLogger/FleetboardClient.cs`)

The KeyLogger client now supports:

1. **Reverse Shell Command Sending** - Send commands to the agent
2. **Response Handling** - Receive and process command results
3. **Enhanced WebSocket Communication** - Bidirectional communication with improved reliability
4. **Buffer Management** - Larger buffers to handle command outputs

## Protocol Details

### Command Format

**Reverse Shell Command:**
```json
{
  "type": "reverse-shell",
  "sessionId": "unique-session-id",
  "command": "ls",
  "args": ["-la"],
  "timeout": 30
}
```

**Response Format:**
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

## Testing

Comprehensive test coverage includes:

1. **Session Management Tests** - Testing creation, activity tracking, and cleanup
2. **Command Execution Tests** - Testing various command scenarios
3. **Error Handling Tests** - Testing failure conditions and edge cases
4. **Integration Tests** - Testing full end-to-end flow

## Security Considerations

### Input Validation
- All command inputs are validated using Zod schemas
- Command length limits to prevent buffer overflows
- Argument validation to prevent injection attacks

### Session Security
- Unique session IDs for each command
- Automatic expiration after 30 minutes of inactivity
- Session cleanup to prevent resource leaks

### Communication Security
- All communication over encrypted WebSocket connections
- Message validation before processing
- Error handling to prevent information leakage

## Performance Considerations

### Memory Management
- Sessions are tracked efficiently in memory
- Automatic cleanup prevents memory leaks
- Command execution is asynchronous to prevent blocking

### Network Efficiency
- Streamlined JSON serialization/deserialization
- Optimized WebSocket message handling
- Batch processing where appropriate

## Future Enhancements

### Planned Improvements
1. **Enhanced Command Execution** - Support for more complex command execution with streaming
2. **Session Persistence** - Persistent session state across agent restarts
3. **Advanced Security** - Enhanced encryption and authentication mechanisms
4. **Monitoring** - Enhanced metrics and monitoring capabilities

## Deployment

### Requirements
- Node.js >= 22
- pnpm >= 12.14.0
- Bun >= 1.4.3

### Build Process
```bash
pnpm install
pnpm run build
pnpm run test
```

### Release Process
Automated via GitHub Actions workflow that:
- Builds the project
- Runs all tests
- Publishes to npm
- Creates GitHub release

## Integration with Existing Systems

The reverse shell implementation maintains full backward compatibility with existing Fleetboard functionality:

- Existing telemetry collection continues to work unchanged
- All existing communication protocols are preserved
- New reverse shell functionality is optional and additive
- No breaking changes to the public API

## Monitoring and Debugging

### Logs
- Comprehensive logging for command execution
- Session creation and cleanup tracking
- Error details for debugging

### Metrics
- Session statistics
- Command execution times
- Error rates

This implementation provides a secure, robust, and production-ready solution for reverse shell capabilities in Fleetboard.