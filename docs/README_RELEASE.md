# LinguaSphere MVP: Release & Deployment Checklist

This document outlines the steps required to set up, deploy, and test the LinguaSphere MVP application.

## 1. Firebase Project Setup

1.  **Create a Firebase Project**: Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2.  **Enable Authentication**:
    *   In the Firebase Console, go to **Authentication**.
    *   Click "Get Started".
    *   Enable the **Email/Password** and **Google** sign-in providers.
3.  **Set up Firestore**:
    *   Go to **Firestore Database**.
    *   Click "Create database".
    *   Start in **Production mode**.
    *   Choose a location for your database.
4.  **Register Web App**:
    *   Go to Project Settings.
    *   Under "Your apps", click the Web icon (`</>`).
    *   Register your app. You will be given a `firebaseConfig` object.
5.  **Environment Variables**:
    *   Create a `.env.local` file in the root of the project.
    *   Copy your `firebaseConfig` values into this file, prefixed with `NEXT_PUBLIC_FIREBASE_`. For example:
        ```
        NEXT_PUBLIC_FIREBASE_API_KEY="AIza..."
        NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
        NEXT_PBLIC_FIREBASE_PROJECT_ID="..."
        NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
        NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
        NEXT_PUBLIC_FIREBASE_APP_ID="..."
        ```

## 2. Firestore Rules & Indexes

1.  **Deploy Firestore Rules**:
    *   The project contains a `firestore.rules` file.
    *   Deploy these rules to your Firebase project using the Firebase CLI:
        ```bash
        firebase deploy --only firestore:rules
        ```
2.  **Create Firestore Indexes**: The following indexes are recommended for query performance, especially for the leaderboard.
    *   **Collection**: `users`
        *   **Field**: `xp`
        *   **Order**: Descending
    *   **Collection**: `classSessions`
        *   **Fields**: `joinCode` (Ascending), `status` (Ascending)

## 3. Test Accounts

Create at least two user accounts for testing:

1.  **Student Account**:
    *   Sign up through the app's UI.
    *   Keep the default `role` of "student".
2.  **Teacher Account**:
    *   Sign up a second user.
    *   Manually edit this user's document in the `users` collection in the Firebase Console.
    *   Set the `role` field to `"teacher"`.

## 4. Known Limitations & Placeholders

*   **No Real AI Integration**: All "AI" features (headline suggestion, lesson generation, weekly mission personalization) are currently simulated with mock data or simple heuristics. They do not make live calls to a GenAI model.
*   **No Real-time Multiplayer (Live Mode)**: The "Classroom Live Mode" simulates the UI flow but does not use real-time listeners (e.g., WebSockets or Firestore `onSnapshot` for live responses). Student responses will appear on the teacher's screen upon manual refresh.
*   **No XR/VR/AR**: The XR Culture Mode is a placeholder and links to a "Coming Soon" page.
*   **Mock Data**: Most of the application currently runs on local mock data (`src/lib/data.ts` and `src/lib/culture-data.ts`) instead of fetching from Firestore. This includes lessons, progress, cultural capsules, etc.
*   **No PDF Export**: The CV export is limited to "Copy to Clipboard".

## 5. MVP Demo Script

A quick 7-step script to demonstrate the core functionality.

1.  **Take Placement Test**: As a new student, navigate to `Learn` > `Take Placement Test`. Complete the test to get an assigned CEFR level.
2.  **Complete a Lesson**: Go to the `Learn` tab, choose a lesson, and complete it. Observe the immediate feedback on MCQs and the XP/Star award on completion.
3.  **Explore a Cultural Capsule**: Go to the `Culture` tab, select a capsule, read it, and "Mark as Complete". Observe the XP/Star award.
4.  **Claim Weekly Mission**: After completing a few lessons/capsules, go to the `Dashboard`. If the weekly mission is complete, the "Claim Reward" button will be active. Click it.
5.  **View Leaderboard**: Go to the `Leaderboard` tab to see your position relative to other mock users.
6.  **Update CV**: Go to the `Career` tab, edit your CV, and use the "AI Suggest" button for the headline.
7.  **Switch to Teacher Role**: Manually update your user's role to "teacher" in Firestore. Log in and navigate to the `Teach` tab to view the Teacher Suite dashboard.
