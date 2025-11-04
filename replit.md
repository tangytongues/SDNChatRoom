# SDN-Controlled Chat Room Platform

## Overview

This is a Software-Defined Networking (SDN) chat platform that demonstrates network control concepts through a real-time communication application. The platform simulates SDN controller behavior by managing bandwidth allocation, Quality of Service (QoS) policies, and room-level network isolation for chat rooms. Users can create isolated chat rooms with configurable network policies, join rooms to communicate in real-time, and monitor network metrics through an administrative dashboard.

The application combines WebSocket-based real-time messaging with simulated SDN network management, providing a technical demonstration of how software-defined networking principles can be applied to application-level resource management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Framework**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design system
- Custom color variables and theme system supporting light/dark modes
- Design inspired by modern DevOps platforms (Vercel, Railway) with technical dashboard aesthetics

**State Management Strategy**
- Socket.io client for real-time bidirectional communication
- React Context (SocketProvider) for managing WebSocket connection state
- TanStack Query for API data fetching and caching
- Local component state for UI interactions

**Key Design Patterns**
- Component composition with reusable UI primitives
- Custom hooks for shared logic (useSocket, useToast, useIsMobile)
- Context providers for global state (Socket connection, Sidebar state)
- Controlled components for form inputs with validation

### Backend Architecture

**Technology Stack**
- Node.js with Express for HTTP server and REST API
- TypeScript with ES modules for type safety
- Socket.io for WebSocket server handling real-time events
- Express session middleware for authentication state management

**Server Structure**
- `server/index.ts`: Main application entry point with Express setup and middleware
- `server/routes.ts`: REST API endpoints for authentication, rooms, and messages
- `server/socket.ts`: WebSocket event handlers and SDN controller simulation
- `server/storage.ts`: In-memory data storage abstraction layer
- `server/vite.ts`: Development server integration with Vite HMR

**SDN Controller Simulation**
The application includes a simulated SDN controller class that:
- Tracks per-room network metrics (message count, bandwidth usage, messages per second)
- Implements message queuing based on QoS priority levels (high/medium/low)
- Calculates simulated bandwidth consumption (~1KB per message)
- Enforces bandwidth limits by queuing or dropping messages
- Provides real-time metrics updates to connected clients

**Authentication Mechanism**
- Session-based authentication using express-session
- bcrypt for password hashing (10 salt rounds)
- Session data stored in memory (development) with PostgreSQL support via connect-pg-simple
- Protected routes check session userId before allowing access

### Data Storage

**Current Implementation**
- In-memory storage using Map data structures (MemStorage class)
- Implements IStorage interface for future database migration
- Stores users, chat rooms, messages, and room user counts

**Database Schema (Drizzle ORM)**
The application defines PostgreSQL schemas using Drizzle ORM:

**Users Table**
- `id`: UUID primary key (auto-generated)
- `username`: Unique text field
- `password`: Hashed password text field

**Chat Rooms Table**
- `id`: UUID primary key (auto-generated)
- `name`: Room name (text)
- `bandwidthLimit`: Integer representing Mbps limit
- `qosPriority`: Text field (high/medium/low)
- `isIsolated`: Integer boolean (1=isolated, 0=not isolated)
- `createdBy`: User ID reference

**Messages Table**
- `id`: UUID primary key (auto-generated)
- `roomId`: Reference to chat room
- `userId`: Reference to user
- `username`: Denormalized username for display
- `content`: Message text
- `priority`: Message priority (normal by default)
- `timestamp`: Auto-generated timestamp

**Migration Strategy**
- Drizzle Kit configured for PostgreSQL migrations
- Schema definitions in `shared/schema.ts` with Zod validation schemas
- Currently using in-memory storage; database connection awaits DATABASE_URL environment variable

### Real-Time Communication

**WebSocket Architecture**
- Socket.io for bidirectional event-based communication
- Client connects on app initialization
- Server maintains room-based namespaces for message isolation

**Socket Events**
- `join_room`: User joins a chat room, receives room state and message history
- `leave_room`: User leaves a chat room, updates user count
- `send_message`: User sends a message, processed through SDN controller
- `new_message`: Broadcasts messages to room participants
- `room_metrics_update`: Real-time bandwidth and performance metrics
- `user_joined` / `user_left`: Room presence notifications

**SDN Policy Enforcement**
Messages flow through the SDN controller which:
1. Checks bandwidth availability against room limits
2. Queues messages based on QoS priority
3. Updates metrics (bandwidth usage, messages per second)
4. Processes queue periodically (every 100ms)
5. Emits metrics updates to all room participants

## External Dependencies

### Third-Party Services
- **Google Fonts**: Inter (UI text) and JetBrains Mono (monospace data display)

### Core Libraries

**Frontend**
- React 18+ with TypeScript
- Socket.io-client for WebSocket communication
- TanStack Query v5 for data fetching and caching
- Wouter for routing
- date-fns for date formatting

**UI Components**
- Radix UI primitives (20+ component packages) for accessible, unstyled components
- shadcn/ui design system (configured in components.json)
- Tailwind CSS v3 with custom configuration
- class-variance-authority and clsx for conditional styling
- Lucide React for icon components

**Backend**
- Express.js for HTTP server
- Socket.io for WebSocket server
- bcrypt for password hashing
- express-session for session management
- connect-pg-simple for PostgreSQL session storage (configured but not active)

**Database & ORM**
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection (when enabled)
- drizzle-zod for runtime schema validation

**Development Tools**
- Vite with React plugin for fast development and building
- esbuild for server-side bundling
- tsx for running TypeScript directly in development
- @replit/vite-plugin-* packages for Replit IDE integration

### Build Configuration
- TypeScript with strict mode and ES modules
- Path aliases: `@/` for client, `@shared/` for shared code
- Vite serves client from `client/` directory, builds to `dist/public`
- Server bundles to `dist/index.js` with external packages