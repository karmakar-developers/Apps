# Privacy Policy for Chess Masters

**Effective Date:** December 14, 2026  
**Last Updated:** December 14, 2026  
**App Name:** Chess Masters  
**Package Name:** `com.karmakardevelopers.chess`  
**Developer:** Karmakar Developers  
**Contact Email:** [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com) (In-App Support: [karmakar.developers@gmail.com](mailto:karmakar.developers@gmail.com))

---

## 1. Introduction

Welcome to **Chess Masters**, developed and published by **Karmakar Developers** ("we", "our", or "us"). This Privacy Policy explains how we collect, use, store, share, and protect information when you use the Chess Masters mobile application on Android (the "App").

By downloading, installing, or using Chess Masters, you agree to the handling of information as described in this Privacy Policy. If you do not agree with this Policy, please do not use the App.

---

## 2. Summary of Key Privacy Practices

- **Playable Without an Account:** You can use Chess Masters as a **Guest User** for offline chess matches, adaptive engine play, tactical puzzles, coach mode, board creation, and interactive lessons without signing in.
- **Two Separate, Optional Sign-In Methods:**
  - **Google Account Sign-In:** Optional for free play, and required to purchase or restore **Chess Masters Pro** plans or manage your account profile.
  - **Google Play Games Services:** Optional and completely independent from Google Sign-In, used solely for global Elo Leaderboards and displaying your public gamer tag.
- **No Advertising SDKs & No Data Selling:** Chess Masters does **not** display third-party advertisements and does **not** sell, rent, or trade your personal information to third parties.
- **On-Device Storage First:** Match histories, puzzle progress, custom boards, statistics, app preferences, and daily free-tier puzzle allowances are stored locally on your device.
- **In-App Account Deletion:** Signed-in users can permanently delete their account and associated profile data directly inside the App via **More → Account Management → Menu (⋮) → Delete Account**.
- **Minimal Permissions:** Chess Masters does not request access to your camera, microphone, contacts, SMS, call logs, precise location, or broad external photo/media storage permissions.

---

## 3. Information We Collect and Process

### A. Optional Google Account Sign-In
You may optionally sign in with a **Google Account** (required if you want to purchase or restore **Chess Masters Pro**). When you sign in, standard profile information is provided:
- **Account Identifier:** A unique user identifier
- **Email Address:** Your Google Account email address
- **Display Name:** Your profile display name
- **Profile Photo:** Your public profile picture (used to display your avatar inside the App)

**Purpose:** To authenticate your session, display your account profile in the App, link **Chess Masters Pro** purchases and entitlements across sessions and devices, and pre-fill basic contact details if you choose to email support via **Contact Us**.

### B. Optional Google Play Games Services Sign-In & Leaderboards
Independently of your Google Account sign-in, you may optionally connect **Google Play Games Services** for global leaderboards. When connected, Google Play Games Services provides:
- **Player Identifier:** Your Google Play Games Player ID
- **Gamer Name & Title:** Your Play Games display name and title
- **Player Avatar:** Your gamer avatar image URI
- **Leaderboard Score (Chess Elo Rating):** Your Elo rating submitted to the public **Chess Masters** Leaderboard

**Purpose:** To display your Play Games profile in **Account Management** and **Leaderboard**, submit your Chess Elo score, and retrieve global leaderboard standings (display names, avatars, ranks, and Elo scores of ranked players).

### C. In-App Purchases, Subscriptions & Purchase Management
Chess Masters offers optional paid upgrades (**Chess Masters Pro** — Monthly, Yearly, and Lifetime plans) processed through **Google Play Billing** and managed via our purchase management service (**RevenueCat**).
- **Account & Entitlement Data:** We process purchase tokens, order/transaction identifiers, product IDs, Pro entitlement status, and subscription renewal/expiration dates linked to your signed-in account user identifier.
- **Device & Regional Diagnostics (When Signed In):** To support cross-device entitlement validation, storefront pricing context, and customer support troubleshooting, the App syncs basic non-sensitive device and session metadata:
  - Account email address and display name
  - App version, Play Store storefront country code, device language, device model, and Android OS version
- **Payment Information:** Credit card numbers, UPI/bank details, and billing addresses are handled exclusively by **Google Play** and are never collected, accessed, or stored by Karmakar Developers or Chess Masters.

### D. Locally Stored Game, Puzzle & Content Data (On-Device Only)
The following data is created and stored **strictly on your device** within the app's secure private sandbox storage and is not uploaded to a developer-hosted game server:
- Saved and completed chess game records, move histories, and match results
- Custom boards, custom puzzles, puzzle ratings, solved/attempted puzzle progress, learning guide progress, challenge progress, and chess statistics
- Appearance settings, board themes, piece styles, sound, vibration, coach voice, and auto-update preferences
- Daily free-tier puzzle allowance counters (which reset locally every day) and per-game board analysis counters
- **Exported Puzzle Diagrams:** When you tap Download on a created puzzle, the App renders a PNG diagram locally on your device and saves it directly to your device's Pictures folder using standard scoped media storage without requesting broad storage permissions.

### E. Audio & Voice Features (Text-to-Speech)
Chess Masters uses Android's system **Text-to-Speech (TTS)** framework (such as Google Speech Services or an installed compatible TTS engine) to read coaching explanations and puzzle learning tips aloud.
- Voice synthesis occurs through your device's installed TTS service. Chess Masters does **not** record voice input or access your microphone.

### F. Customer Support & Platform Services
- **Contact Us (Support Email):** If you tap **Contact Us** in the **About** screen, the App prepares a draft email in your device's email app addressed to `karmakar.developers@gmail.com` pre-filled with your account email/display name (if signed in), Pro status, active product ID, app version, device model, and Android version. Nothing is transmitted unless you choose to send the email.
- **Google Play In-App Updates & In-App Review:** Used to check for official App updates (configurable in Settings) and allow you to submit Play Store ratings/reviews via **Send Feedback**. Standard platform and network metadata (such as IP address and app/OS version) may be processed temporarily by **Google LLC** and our infrastructure providers to fulfill requests, maintain security, and prevent fraud.

---

## 4. App Permissions Used

Chess Masters declares only the minimum Android permissions and package queries required for core functionality:

| Permission / Query | Purpose |
| :--- | :--- |
| `android.permission.INTERNET` | Required for optional Google Account Sign-In, Google Play Games Services, Google Play Billing / purchase verification, and Google Play In-App Updates/Review. |
| `android.permission.ACCESS_NETWORK_STATE` | Used to detect offline/online connectivity before leaderboard sync, purchase checks, or network-backed TTS voice checks. |
| `android.permission.VIBRATE` | Provides optional haptic feedback during chess piece moves and invalid-move alerts (configurable in Settings). |
| `TTS_SERVICE` & Speech Engine Queries | Allows Android to bind to installed Text-to-Speech engines (`com.google.android.tts` / compatible TTS providers) for coach voice narration. |
| `mailto:` Intent Query | Allows the **Contact Us** action in the About screen to open your installed email application. |

---

## 5. How We Use Information

We use the information described above strictly to:
1. Provide, operate, and maintain core offline and online features of Chess Masters.
2. Authenticate optional Google Sign-In and Google Play Games Services sessions, display your profile in **Account Management**, and synchronize global Elo leaderboard standings.
3. Process, verify, unlock, and restore **Chess Masters Pro** subscriptions and Lifetime purchases tied to your signed-in account.
4. Enforce daily free puzzle allowances locally on your device.
5. Check for official App updates via Google Play In-App Updates and handle user-initiated support or feedback requests.
6. Prevent fraudulent transactions, unauthorized access, and leaderboard/purchase abuse, and comply with legal obligations.

---

## 6. Third-Party Services & Data Sharing

We do **not** sell your personal data. We share necessary data only with the following platform, authentication, and billing providers:

| Service Provider | Data Processed | Purpose | Privacy Policy |
| :--- | :--- | :--- | :--- |
| **Google Authentication & Identity Services (Google LLC)** | User ID, Email Address, Display Name, Profile Photo URL | Optional Google Sign-In, account verification, and identity linking for Pro entitlements | [Google Privacy Policy](https://policies.google.com/privacy) |
| **Google Play Games Services (Google LLC)** | Play Games Player ID, Gamer Name, Avatar image URI, Elo leaderboard scores | Optional gaming identity, Play Games profile status, and global Elo Leaderboard | [Google Privacy Policy](https://policies.google.com/privacy) |
| **Google Play Billing, In-App Updates & In-App Review (Google LLC)** | Purchase tokens/status, update/review session metadata | Payment processing, license verification, Play Store reviews, and official app updates | [Google Privacy Policy](https://policies.google.com/privacy) |
| **RevenueCat** | User ID, email, display name, app/device metadata (device model, OS version, app version, storefront country, language), purchase tokens, and entitlement status | Cross-session subscription management, entitlement verification, and purchase restoration | [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy/) |

---

## 7. Data Security & Encryption

- **In Transit:** All network communications with authentication, gaming, billing, and platform services are encrypted using industry-standard **HTTPS / TLS**.
- **At Rest:** Local chess records, custom content, preferences, and usage counters reside within Android's secure application sandbox storage. Cloud authentication and billing records are protected by enterprise security controls.
- While we implement reasonable administrative and technical safeguards, no method of electronic transmission or storage is 100% secure.

---

## 8. Data Retention & Account Deletion Policy

### A. In-App Account Deletion
You can delete your Chess Masters account directly inside the App at any time:
1. Open **More → Account Management**.
2. Tap the **three-dots menu (⋮)** in the top-right title bar and select **Delete Account**.
3. Review the confirmation warning and confirm **Delete Account**.

**What happens when you confirm account deletion:**
- Your authentication user account is permanently deleted.
- All user profile and device metadata synced with our purchase management service are cleared and your in-app billing session is signed out.
- **Unrecoverable Action & Subscription Notice:** Deleting your account permanently disconnects your in-app account data and removes in-app access to active purchases or subscriptions associated with that account and cannot be recovered. **Deleting your in-app account does NOT automatically cancel an active recurring Google Play subscription.** To avoid future renewal charges, you must cancel active subscriptions in the **Google Play Store** (**Profile Icon → Payments & subscriptions → Subscriptions → Chess Masters**).

### B. Managing Google Play Games & Local Device Data
- **Google Play Games:** You can connect or sign out of Google Play Games independently using the toggle in **More → Account Management**, and manage or delete your Play Games profile/game data in the **Google Play Games** app or your Google Account (`myaccount.google.com`).
- **Local Data:** Uninstalling **Chess Masters** or selecting **Clear Storage / Clear Data** in Android Settings immediately deletes all locally stored game histories, custom boards/puzzles, puzzle progress, preferences, and daily usage counters from your device.

### C. Email Data Deletion Requests
If you wish to request deletion of any residual customer/transaction profile metadata or support correspondence (to the extent permitted by law), contact us at:
- **Email:** [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)
- **Subject Line:** `Data Deletion Request – Chess Masters`
- **Details to Include:** Your Google Account email address used in the App and, if applicable, your Google Play order ID.

Upon verifying your request, we will process deletion within **30 days**, except where retention of transaction records is required for tax, accounting, or fraud-prevention legal compliance.

---

## 9. Children's Privacy

Chess Masters is intended for a general audience and is **not** directed to children under the age of **13** (or the equivalent minimum age of digital consent in your jurisdiction, such as 16 in certain EEA countries). We do not knowingly collect personal information from children under 13 without verifiable parental consent.

If you are a parent or legal guardian and believe your child has provided personal information through optional sign-in or online services without your consent, please contact us at [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com), and we will promptly address your request.

---

## 10. Your Privacy Rights (GDPR, UK GDPR, CCPA/CPRA & India DPDP Act)

Depending on your region, you may have the following rights regarding your personal data:
- **Access & Portability:** Request information about personal data processed via our service providers.
- **Correction:** Update your name, email, or avatar through your Google Account or Google Play Games profile.
- **Deletion / Erasure:** Delete your in-app account via **Account Management → Menu (⋮) → Delete Account**, delete local app data on your device, manage Play Games data via Google, or request record deletion via email (see Section 8).
- **Withdrawal of Consent & Restriction:** Sign out of Google Account or Google Play Games at any time in **Account Management**, disable vibration/coach voice/auto-update in **Settings**, or use the App offline in Guest mode.
- **CCPA/CPRA Notice (California Residents):** We do not sell or share personal information for cross-context behavioral advertising.
- **EEA/UK Supervisory Authority:** You have the right to lodge a complaint with your local data protection authority if you believe your rights have been infringed.

To exercise any privacy right, contact us at [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com).

---

## 11. International Data Transfers

Our third-party infrastructure providers (**Google LLC**, **Firebase**, and **RevenueCat**) may process authentication, leaderboard, update, or purchase verification metadata on servers located in the United States or other jurisdictions outside your country of residence. Where applicable, such transfers are governed by standard contractual safeguards and adequacy mechanisms provided by those vendors.

---

## 12. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect app updates, new legal requirements, or changes in third-party integrations. When we update this Policy, we will revise the **"Last Updated"** date at the top of this document. Continued use of the App after any update constitutes acceptance of the revised Privacy Policy.

---

## 13. Contact Us

If you have any questions, concerns, or deletion requests regarding this Privacy Policy, please contact:

- **Developer:** Karmakar Developers  
- **Privacy & Deletion Email:** [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)  
- **Support Email:** [karmakar.developers@gmail.com](mailto:karmakar.developers@gmail.com)  
- **Application:** Chess Masters (`com.karmakardevelopers.chess`)

---

## Appendix: Google Play Console Data Safety Reference

*(Use this reference summary when completing or auditing the **Data Safety** section in Google Play Console.)*

| Question / Category | Recommended Play Console Declaration | Notes |
| :--- | :--- | :--- |
| **Does your app collect or share any required user data types?** | **Yes** | Optional Google Sign-In, optional Play Games Services v2 profile/leaderboard, and purchase/subscription management for Pro upgrades. |
| **Is all data encrypted in transit?** | **Yes** | HTTPS/TLS for authentication, Play Games Services, Google Play Billing, In-App Updates/Review, and purchase management. |
| **Do you provide a way for users to request that their data is deleted?** | **Yes (In-App + Support Email)** | In-app deletion via **More → Account Management → Menu (⋮) → Delete Account**, plus email deletion request (`developers.karmakar@gmail.com`), Play Games controls, and local Clear Storage/uninstall. |
| **Personal Info — Name** | Collected (Optional) • Shared with purchase service (when signed in) • App Functionality, Account Management & Personalization | Google Display Name (on Google Sign-In) and Play Games Gamer Name (on Play Games Sign-In). |
| **Personal Info — Email Address** | Collected (Optional) • Shared with purchase service (when signed in) • App Functionality, Account Management & Support | Collected when user signs into Google Account; synced for purchase validation and optionally pre-filled when user opens Contact Us email. |
| **Personal Info — User IDs** | Collected (Optional / Required for Pro) • Shared with authentication, purchase & Google Play Games services • App Functionality, Fraud Prevention & Account Management | Account User ID (used for purchase entitlement verification) and Play Games Player ID (on optional Play Games sign-in). |
| **Device Info / App Metadata** | Collected (Optional, when signed in for Pro/Billing) • Shared with purchase service • App Functionality & Diagnostics | Device model, operating system version, app version, storefront country code, and language preferences synced for subscription validation and support. |
| **App Activity / Game Content** | Collected (Optional) • App Functionality | Chess Elo score submitted to Google Play Games Leaderboard when signed into Play Games. Local games, custom boards, and custom puzzles remain on device only. |
| **Financial Info — Purchase History** | Collected (Optional, if Pro purchased) • Shared with Google Play & purchase service • App Functionality & Fraud Prevention | Subscription/one-time entitlement verification & purchase restoration. No raw card/bank info collected. |
| **Ads** | Does not contain ads | Declare **No ads** in Play Console App Content. |
