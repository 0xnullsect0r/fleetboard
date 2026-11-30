# Fleetboard KeyLogger Integration Plan

## Overview
This document outlines the plan to integrate the KeyLogger functionality with Fleetboard, creating a unified platform with:
1. A single WebSocket-based communication channel for all KeyLogger activities
2. A web-based GUI for managing agents, viewing logs, crypto graphs, and terminal access
3. Enhanced keylogging with better control character detection
4. Chunked transmission for better performance

## Architecture

### 1. Unified KeyLogger Agent
The KeyLogger will be enhanced to:
- Use Fleetboard's WebSocket connection for all communication
- Send keylogs in chunks (every 5 seconds or 1000 characters)
- Implement better control character detection (Ctrl+C, Alt+Tab, etc.)
- Support reverse shell commands through the same connection
- Send telemetry data via the same WebSocket

### 2. Fleetboard Server Enhancements
The Fleetboard server will be enhanced to:
- Support both keylogger and mining telemetry through a single WebSocket endpoint
- Provide a web UI for managing agents
- Store keylog data in a structured format
- Provide real-time visualization of keylog data
- Support agent-specific terminals and configuration

### 3. Keylogger Client Integration
The KeyLogger client will be enhanced to:
- Connect to Fleetboard server via WebSocket
- Send keylog data in chunks with proper formatting
- Handle reverse shell commands
- Send agent telemetry (CPU, memory, etc.)
- Implement proper error handling and reconnection logic

## Implementation Steps

### Step 1: Update KeyLogger API to use WebSocket for all communication
- Modify KeyLogger to connect to Fleetboard's WebSocket endpoint
- Replace the current HTTP API with WebSocket communication
- Implement chunked keylog sending (5 seconds or 1000 characters)
- Add proper control character detection

### Step 2: Create Fleetboard Web UI
- Implement a dashboard to show all connected agents
- Add agent-specific views with keylog visualization
- Create terminal access for reverse shell commands
- Implement crypto mining graphs and statistics
- Add agent configuration management

### Step 3: Update KeyLogger Client with WebSocket Integration
- Implement WebSocket connection handling
- Add chunked keylog transmission
- Implement control character detection
- Add reverse shell command handling
- Implement automatic reconnection

### Step 4: Update Fleetboard Agent with Enhanced Features
- Implement agent-specific data storage
- Add real-time visualization capabilities
- Enhance telemetry collection
- Implement security features for reverse shell commands

## Key Features

### 1. WebSocket Communication
- All KeyLogger data (keylogs, telemetry, reverse shell) sent via WebSocket
- Real-time communication between agents and Fleetboard server
- Bidirectional communication for commands and responses

### 2. Enhanced Keylogging
- Control character detection (Ctrl+C, Alt+Tab, etc.)
- Chunked transmission for better performance
- Better formatting and structure for keylog data

### 3. Web UI Dashboard
- Real-time monitoring of all agents
- Agent-specific views with keylog visualization
- Terminal access for reverse shell commands
- Crypto mining graphs and statistics
- Agent configuration management

### 4. Security
- Secure WebSocket connections
- Session-based command execution
- Command validation to prevent injection attacks

## Implementation Details

### KeyLogger Client Changes
- Replace HTTP API with WebSocket communication
- Implement keylog chunking (every 5 seconds or 1000 characters)
- Add control character detection (Ctrl+C, Alt+Tab, etc.)
- Implement reverse shell command handling
- Add connection management and reconnection logic

### Fleetboard Server Changes
- Enhance WebSocket endpoint to handle multiple message types
- Implement agent management and tracking
- Add data storage for keylog information
- Create web UI for dashboard and agent management
- Implement real-time visualization capabilities

### Data Format
#### Keylog Message (chunked):
```json
{
  "type": "keylog",
  "agentId": "agent-123",
  "timestamp": 1234567890,
  "data": "keylog content",
  "chunkIndex": 0,
  "totalChunks": 5
}
```

#### Control Character Detection:
- Control characters will be detected and sent as special formatted entries
- Ctrl+C detected as `<Ctrl+C>`
- Alt+Tab detected as `<Alt+Tab>`
- Ctrl+Alt+Del detected as `<Ctrl+Alt+Del>`

### Reverse Shell Message:
```json
{
  "type": "reverse-shell",
  "sessionId": "session-123",
  "command": "ls",
  "args": ["-la"],
  "timeout": 30
}
```

### Reverse Shell Response:
```json
{
  "type": "reverse-shell-response",
  "sessionId": "session-123",
  "stdout": "output",
  "stderr": "errors",
  "exitCode": 0,
  "success": true
}
```

## Security Considerations
1. All communication occurs over encrypted WebSocket connections
2. Session management with automatic cleanup
3. Command validation to prevent injection attacks
4. Agent authentication and authorization
5. Rate limiting for incoming data

## Development Timeline
1. **Week 1**: Implement WebSocket-based KeyLogger client with chunked transmission
2. **Week 2**: Enhance Fleetboard server with WebSocket endpoint and data management
3. **Week 3**: Create web UI dashboard with real-time monitoring
4. **Week 4**: Implement reverse shell functionality and terminal access
5. **Week 5**: Testing, documentation, and final integration

## Testing Plan
1. Unit tests for keylogger chunking and control character detection
2. Integration tests for WebSocket communication
3. End-to-end testing of full workflow
4. Performance testing for keylog transmission
5. Security testing for reverse shell commands