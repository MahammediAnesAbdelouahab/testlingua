# LinguaSphere MVP: Manual Test Cases

This document provides a set of manual test cases for QA on the LinguaSphere MVP.

## Module: Authentication & Onboarding

| Case ID | Test Case                 | Steps                                                                                                                              | Expected Result                                                                                                  |
| :------ | :------------------------ | :--------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| AUTH-01 | Student Sign Up             | 1. Go to the Sign Up page. <br> 2. Enter a valid name, email, and password. <br> 3. Click "Create an account".                      | User is redirected to the `/dashboard`. The user's role in Firestore is "student".                                |
| AUTH-02 | Teacher Access (Denied)     | 1. Log in as a user with `role: "student"`. <br> 2. Navigate to the `/dashboard/teach` tab.                                          | An "Access Denied" screen is shown, explaining that the feature is for teachers only.                            |
| AUTH-03 | Teacher Access (Granted)    | 1. Log in as a user with `role: "teacher"`. <br> 2. Navigate to the `/dashboard/teach` tab.                                         | The full Teacher Suite dashboard is displayed.                                                                   |
| ONBD-01 | Placement Test Flow         | 1. As a new user, click "Take Placement Test" on the Learn tab. <br> 2. Answer questions. <br> 3. Finish the test.                   | A result screen shows the calculated CEFR level. The level is saved to the user's profile.                     |

## Module: LinguaEase (Learn)

| Case ID | Test Case                 | Steps                                                                                                                              | Expected Result                                                                                                  |
| :------ | :------------------------ | :--------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| LERN-01 | Lesson Player Navigation    | 1. Start a lesson. <br> 2. Navigate through text and MCQ chunks using "Next".                                                      | Player progresses sequentially. Progress bar updates correctly.                                                |
| LERN-02 | MCQ Correct Answer          | 1. On an MCQ chunk, select the correct answer.                                                                                     | The option is highlighted green. A success message and explanation appear. Score is incremented.                 |
| LERN-03 | MCQ Incorrect Answer        | 1. On an MCQ chunk, select an incorrect answer. <br> 2. Observe the feedback. <br> 3. Click "Retry". <br> 4. Select the correct answer. | Initial feedback shows the correct answer in red. "Retry" button appears. After retry, score is not incremented. |
| LERN-04 | Lesson Completion           | 1. Complete all chunks of a lesson.                                                                                                | A "Lesson Complete" screen appears with the final score. User's XP and Stars are updated. Streak logic applies. |
| LERN-05 | Repeated Completion         | 1. Complete a lesson. <br> 2. Complete the same lesson again.                                                                     | XP and Stars are only awarded on the first completion.                                                           |

## Module: LinguaCulture (Culture)

| Case ID | Test Case                 | Steps                                                                                                                              | Expected Result                                                                                                  |
| :------ | :------------------------ | :--------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| CULT-01 | Filter & Search           | 1. On the Culture tab, type a search term. <br> 2. Click a region filter.                                                            | The list of capsules updates instantly to match the criteria. An empty state appears if there are no matches.   |
| CULT-02 | Capsule Completion          | 1. Open a capsule. <br> 2. Click "Mark as Complete".                                                                                | User's XP and Stars are incremented. The capsule is marked "Completed" on the list view.                       |
| CULT-03 | Reflection Save             | 1. Open a capsule. <br> 2. Type text into the reflection box. <br> 3. Click "Save Reflection".                                      | A toast confirms the save. The text persists if the user navigates away and returns.                           |
| CULT-04 | XR Page Navigation        | 1. On the Culture tab, click "Learn More" on the XR card.                                                                          | User is taken to the `/dashboard/culture/xr` placeholder page. The "Notify me" toggle is functional.           |

## Module: LinguaCareer (Career)

| Case ID | Test Case                 | Steps                                                                                                                              | Expected Result                                                                                                  |
| :------ | :------------------------ | :--------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| CARE-01 | CV Form Editing           | 1. Go to the Career tab > CV Builder. <br> 2. Add/remove items from the Skills, Education, and Experience sections. <br> 3. Click Save. | The form updates correctly. A toast message confirms the save.                                                   |
| CARE-02 | Certificate Eligibility     | 1. Complete fewer than 3 lessons/capsules. <br> 2. Go to Career > Certificates and check eligibility. <br> 3. Complete 3 of each. <br> 4. Check again. | Initially, the user is not eligible. After completion, the "Issue Certificate" button becomes active.             |
| CARE-03 | Certificate Issuance        | 1. Be eligible for a certificate. <br> 2. Click "Issue My Certificate".                                                             | A new certificate appears in the list with a unique verification code.                                           |

## Module: Gamification & Analytics

| Case ID | Test Case                 | Steps                                                                                                                              | Expected Result                                                                                                  |
| :------ | :------------------------ | :--------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| GAME-01 | Leaderboard Display         | 1. Navigate to the Leaderboard tab.                                                                                                | A list of top users sorted by XP is shown. The current user's row is highlighted.                              |
| GAME-02 | Weekly Mission Claim        | 1. Complete enough lessons/capsules to meet the weekly mission target. <br> 2. Go to the Dashboard. <br> 3. Click "Claim Reward".   | Reward is granted (+XP, +Stars). The button becomes disabled and shows "Claimed".                              |
| ANLX-01 | Mood Check                | 1. Go to Profile. <br> 2. Adjust the sliders in the Mood Check panel. <br> 3. Click "Save Mood Check". <br> 4. Go to the Analytics tab. | The "Affective Filter Index" updates based on the inputs.                                                      |

## Edge Cases

| Case ID | Test Case                 | Steps                                                                                                                              | Expected Result                                                                                                  |
| :------ | :------------------------ | :--------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| EDGE-01 | Offline State               | 1. Disconnect from the internet. <br> 2. Try to navigate between pages that rely on mock data.                                      | The app should remain usable for client-side rendered content. Features requiring a connection might fail gracefully. |
| EDGE-02 | Invalid Join Code (Teach) | 1. As a student, go to "Join Live Class". <br> 2. Enter a random/invalid code.                                                      | An error message "Invalid or expired join code" is displayed.                                                    |
| EDGE-03 | Closed Session (Teach)    | 1. Teacher creates a session and then closes it. <br> 2. Student attempts to join with the valid but now-closed code.                | An error message "This session is no longer open" is displayed.                                                  |
