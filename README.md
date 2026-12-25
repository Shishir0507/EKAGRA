# Task 3 – EKAGRA | Pomodoro Focus Timer

## About the Project

EKAGRA is a Pomodoro Timer application developed using React. It is designed to help users improve their productivity by dividing work into focused sessions followed by short breaks.

The application provides timer controls, customizable session durations, and daily productivity tracking through a simple and minimal interface.

## Features

- **Customizable Timer:** Users can change focus and break durations according to their needs.
- **Start, Pause and Reset:** Control the timer during an active session.
- **Automatic Session Switching:** Once a focus session ends, the timer switches to break mode and vice versa.
- **Completed Sessions:** Keeps track of the number of completed focus sessions.
- **Daily Focus Time:** Displays the total time spent focusing during the day.
- **Sound Notification:** Plays a sound when a focus or break session ends.
- **Daily Streak:** Tracks consecutive days of productivity.

## How It Works

### 1. Timer Management

The timer is developed using React state. `useState` is used to manage the remaining time, selected mode, and running status.

The `setInterval()` function updates the timer every second. The timer can be started, paused, or reset using the available controls.

### 2. Focus and Break Sessions

EKAGRA has two modes:

- Focus Mode – For dedicated work or study.
- Break Mode – For taking short breaks.

When the timer reaches zero, the application automatically switches to the next session.

### 3. React Components and Hooks

The application is divided into reusable React components to keep the code organized.

- **Components:** Separate parts of the timer interface.
- **Props:** Used to pass data and functions between components.
- **useState:** Manages timer values, modes, and session information.
- **useEffect:** Handles timer intervals and updates while ensuring intervals are properly cleaned up.

### 4. Daily Productivity Tracking

The application tracks completed focus sessions and total focus time for the current day. It also includes a daily streak feature to encourage consistent use.

## Level-Up Features

Apart from the basic requirements, I implemented two additional features:

- **End Sound:** An audio notification plays when a session is completed.
- **Daily Streak:** Tracks consecutive days on which focus sessions are completed.

These features make the application more useful for maintaining a regular study or work routine.

## Technologies Used

- React.js – Component-based user interface.
- JavaScript – Timer logic and application functionality.
- HTML – Application structure.
- CSS – Styling and responsive layout.
- Vite – Development server and build tool.

## Project Structure

```text
FocusTimer/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── vite.config.js
```

## How to Run Locally

**1. Clone the repository**

```bash
git clone <repository-url>
```

**2. Navigate to the project folder**

```bash
cd FocusTimer
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the application**

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Reflection

Building EKAGRA helped me understand how React works in a practical application. I learned how to manage state using `useState`, handle timer functionality using `useEffect`, and pass data between components using props.

One of the main challenges was managing timer intervals correctly and ensuring that the timer switches between focus and break sessions without creating unwanted intervals.

I also implemented sound notifications and daily streak tracking as additional features. Overall, this project improved my understanding of React, component-based development, and JavaScript timer logic.

