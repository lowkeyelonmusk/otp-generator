# OTP Generator 🔐

A lightweight, accessible React application that dynamically generates temporary 6-digit One-Time Passwords (OTPs) with an automated expiration countdown timer. Built to demonstrate core React state management, interval side-effects, and component lifecycle control.

## Live Demo
[View Live Project](https://lowkeyelonmusk.github.io/otp-generator)

## Technical Overview

This application showcases key React hooks, timer-based state transitions, and accessible UI patterns:

- **State Management:** Employs React's `useState` hook to manage the OTP string state, active timer flags, and numerical countdown ticks.
- **Side Effects & Lifecycle Control:** Leverages `useEffect` to coordinate a 1-second `setInterval` countdown sequence when an OTP is active, automatically transitioning the state to "expired" once the timer reaches zero.
- **Memory Safety & Cleanup:** Implements standard timer cleanup routines within the `useEffect` return function to prevent memory leaks, race conditions, and orphaned intervals upon component re-renders or unmounting.
- **Interaction Prevention:** Temporarily disables the generation button (`disabled={isActive}`) during an active countdown to prevent spamming and enforce security timeout rules.
- **Accessibility (a11y):** Includes `aria-live="polite"` on the timer container so screen readers dynamically announce real-time countdown updates without interrupting the user.

## Getting Started

Follow the instructions below to set up and run the project locally.

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Cloning and Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/lowkeyelonmusk/otp-generator.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd otp-generator
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```

5. **Deploying to GitHub Pages (Live Updates):**
   To publish your latest code to the live URL:
   ```bash
   npm run deploy
   ```