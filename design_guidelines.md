# Design Guidelines: SDN-Controlled Chat Room Platform

## Design Approach

**Reference-Based Technical Dashboard Approach**

Drawing inspiration from modern DevOps and monitoring platforms (Vercel, Railway, Linear) combined with real-time communication interfaces (Slack, Discord). This creates a professional, technical aesthetic that communicates precision and network-level control while maintaining approachability for demonstration purposes.

**Core Design Principles:**
- **Technical Clarity**: Every network metric and policy should be immediately understandable
- **Real-time Responsiveness**: Visual feedback for all live data and connections
- **Hierarchical Information**: Clear separation between admin controls, monitoring, and chat interfaces
- **Professional Polish**: Presentation-ready interface showcasing SDN concepts effectively

---

## Typography System

**Font Families:**
- Primary: Inter (Google Fonts) - Clean, technical readability for UI text
- Monospace: JetBrains Mono (Google Fonts) - Network data, IPs, bandwidth metrics, logs

**Type Scale:**
- Page Headers: text-3xl md:text-4xl font-bold (tracking-tight)
- Section Titles: text-xl md:text-2xl font-semibold
- Card Headers: text-lg font-semibold
- Body Text: text-base font-normal
- Supporting Text: text-sm font-medium
- Metrics/Data: text-sm md:text-base font-mono
- Small Labels: text-xs font-medium uppercase tracking-wide

---

## Layout System

**Spacing Primitives:**
Use Tailwind units: **2, 3, 4, 6, 8, 12, 16** for consistent rhythm
- Tight spacing: gap-2, p-3 (within components)
- Standard spacing: gap-4, p-4, p-6 (between related elements)
- Section spacing: py-8, py-12 (vertical sections)
- Page padding: p-6 md:p-8 (container padding)

**Grid Structure:**
- Dashboard Layout: Sidebar (w-64) + Main Content Area
- Responsive: Stack sidebar on mobile, side-by-side on md:
- Cards Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for metrics
- Chat + Monitoring: Two-column split on desktop (grid-cols-1 lg:grid-cols-2)

**Container Constraints:**
- Dashboard content: max-w-7xl mx-auto
- Chat messages: max-w-4xl
- Forms: max-w-xl

---

## Component Library

### Navigation & Structure

**Sidebar Navigation:**
- Fixed left sidebar (hidden on mobile, overlay when toggled)
- Sections: Dashboard, Chat Rooms, SDN Policies, Network Topology, Monitoring
- Active state indication with subtle border-l-4
- Icons from Heroicons (outline style) with text labels
- Logout button at bottom

**Top Bar:**
- User avatar and name (right-aligned)
- Breadcrumb navigation (left-aligned)
- Real-time connection status indicator (pulsing dot)
- Height: h-16 with border-b

### Core UI Elements

**Cards:**
- Rounded corners: rounded-lg
- Borders: border with subtle shadow (shadow-sm)
- Padding: p-4 md:p-6
- Hover state: subtle shadow increase (hover:shadow-md transition)

**Buttons:**
- Primary: Filled style with font-semibold, px-4 py-2, rounded-md
- Secondary: Outlined style with border-2
- Danger: For destructive actions (e.g., "Kick User", "Delete Room")
- Icon Buttons: Square p-2 rounded-md for actions

**Badges & Status Indicators:**
- Room Status: Small pills with rounded-full, px-2 py-1, text-xs
- Bandwidth Usage: Progress bars with percentage labels
- Connection Status: Colored dots (w-2 h-2 rounded-full) with labels
- User Count: Number badges on room cards

### Chat Interface

**Message List:**
- Scrollable container with overflow-y-auto max-h-96 md:max-h-[600px]
- Messages: Alternating alignment (own messages right, others left)
- Message bubbles: rounded-2xl with p-3, max-w-xs md:max-w-md
- Timestamp: text-xs below each message
- Username: text-sm font-semibold above message

**Input Area:**
- Fixed bottom position or bottom of container
- Input field: rounded-lg border with p-3
- Send button: Icon button (paper airplane) with primary styling
- Character counter if applicable

**Room List/Selector:**
- Card-based layout with room name, user count, and bandwidth limit
- "Join Room" button on each card
- Active room highlighted with subtle border

### Admin & SDN Controls

**Policy Configuration Panel:**
- Form-based interface with labeled inputs
- Bandwidth Limit: Number input with unit selector (Mbps/Kbps)
- QoS Priority: Radio buttons or select dropdown (High/Medium/Low)
- Isolation Toggle: Switch component
- "Apply Policy" primary button at bottom

**Network Topology Visualization:**
- Canvas area: min-h-96 rounded-lg border with subtle grid background
- Node representations: Circular shapes with labels
- Connection lines: Animated dashed lines showing data flow
- Legend: Small box explaining node types and connection states
- Browser → Chat Server → SDN Controller → Hosts flow clearly illustrated

**Monitoring Dashboard:**
- Grid of metric cards (3-4 per row on desktop)
- Each card shows: Icon, Label, Current Value (large text-2xl font-bold), Trend indicator
- Metrics include:
  - Active Connections (number with user icon)
  - Total Bandwidth Usage (with progress bar)
  - Messages/Second (real-time counter)
  - Active Rooms (number)
- Real-time updates with smooth transitions

### Data Visualization

**Bandwidth Usage Graph:**
- Line chart showing usage over time per room
- Time axis (x) and bandwidth (y) clearly labeled
- Multiple lines for different rooms with legend
- Use Chart.js or similar via CDN

**Room Statistics Table:**
- Responsive table with rounded container
- Columns: Room Name, Users, Bandwidth Limit, Current Usage, Status
- Sortable headers
- Alternating row styling for readability

### Authentication

**Login/Register Pages:**
- Centered card layout (max-w-md mx-auto)
- Minimal design with focus on form
- Logo or app name at top (text-3xl font-bold)
- Form fields with labels, rounded-lg inputs
- "Remember me" checkbox
- Submit button (full width w-full)
- Switch between Login/Register link at bottom

---

## Visual Enhancements

**Icons:** Heroicons (outline) for all interface icons via CDN

**Animations:**
- Connection status: Subtle pulse animation on active indicator
- Data flow: Gentle animation along connection lines in topology
- Card hover: Minimal shadow lift (hover:shadow-md transition-shadow)
- Message send: Smooth scroll to bottom
- Real-time updates: Fade-in for new data (transition-opacity)

**Empty States:**
- Centered illustrations or icons for empty chat rooms, no active connections
- Helpful text guiding users to take action

---

## Accessibility

- Semantic HTML throughout (nav, main, section, article)
- ARIA labels on all interactive elements
- Keyboard navigation support for all controls
- Focus states clearly visible (ring-2 ring-offset-2)
- Form labels associated with inputs
- Alt text for all visual indicators

---

## Images

**No hero images required** for this technical application.

**Icon/Visual Assets:**
- Network topology icons: Use simple geometric shapes (circles, squares) with SVG
- User avatars: Placeholder initials in circular containers or default user icon
- Status indicators: Colored dots and progress bars
- SDN flow diagram: Custom SVG illustration showing the architecture