# Privacy Policy for Expense Insights

**Effective Date:** October 4, 2026  
**Last Updated:** December 14, 2026  
**Application Name:** Expense Insights (Android)  
**Developer:** Karmakar Developers  
**Support Email:** [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)  
**Official Website:** [https://karmakar-developers.github.io/Apps/expense-insights/index.html](https://karmakar-developers.github.io/Apps/expense-insights/index.html)  
**Privacy Policy URL:** [https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-privacy.html](https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-privacy.html)  

---

## 1. Introduction & Overview

**Expense Insights** ("we", "our", "us", or "the App"), developed and published by **Karmakar Developers**, is a personal finance, expense tracking, and budget management application for Android. Protecting your personal and financial privacy is foundational to how we design and operate the App.

This Privacy Policy is written to comply with **Google Play Developer Program Policies** (including the **User Data Policy**, **Data Safety requirements**, **Account and Data Deletion Policy**, and **Google API Services User Data Policy**). It explains what information we access, collect, store, and process, why we process it, how it is protected, and how you can exercise your data rights—including deleting your data and account at any time.

By installing, accessing, or using Expense Insights, you acknowledge that you have read and understood this Privacy Policy.

---

## 2. Privacy-First, Offline-First Architecture

Expense Insights is built on a **Privacy-First, Offline-First** model:

* **Local-First Financial Storage:** All of your financial records—including transactions, income and expense amounts, accounts, account groups, categories, subcategories, budgets, recurring transaction schedules, and receipt attachments—are stored locally on your Android device inside the App's private sandboxed storage.
* **No Third-Party Advertising or Profiling:** The App contains **no third-party advertisements** and does not integrate advertising SDKs, behavioral trackers, or cross-app tracking technologies.
* **Zero Sale of User Data:** We **never** sell, rent, trade, license, or monetize your personal or financial data to advertisers, data brokers, financial institutions, or any other third parties.

---

## 3. Information We Collect, Access, and Process

In accordance with Google Play's User Data Policy, below is a disclosure of the categories of data accessed or collected by the App and the purpose for each:

### A. Financial & Transaction Data (Stored Locally on Your Device)
* **Data Processed:** Transaction amounts, transaction types (Income, Expense, Transfer), dates and timestamps, notes/descriptions, payment accounts, account groups, starting balances, custom categories and subcategories, recurring transaction rules, and budget limits entered by you.
* **Purpose:** To compute account balances, render financial charts and insights, display home screen widgets, track budget health, and generate user-initiated CSV/PDF exports.
* **Where It Is Stored:** Stored strictly on your device inside the App's private local storage. We do **not** upload or store your transaction records on Karmakar Developers' servers. If you unlock **Expense Insights Pro** and explicitly enable **Google Drive Sync**, your backup file is uploaded directly from your device to your own personal Google Drive account (see Section 4).

### B. Receipt Photos & Media Attachments (Optional & Stored Locally)
* **Data Processed:** Photos of receipts, bills, or invoices that you explicitly capture with your Camera or select using the Android System Photo Picker to attach to a transaction.
* **Purpose:** To let you keep visual proof of purchase alongside your expense records.
* **Where It Is Stored:** Saved exclusively within the App's private local storage on your device. Receipt images are never uploaded to our servers or included in cloud backups. The App uses Android's system Photo Picker and does not request broad access to your device's photo gallery.

### C. Google Account & Authentication Information (Optional)
* **Data Collected:** When you optionally choose to sign in using **Continue with Google** (via Google Identity Services and Firebase Authentication), we receive your basic Google profile details:
  * Display Name
  * Email Address
  * Profile Photo URL
  * Account Authentication Identifier
* **Purpose:**
  1. To display your profile identity inside the App.
  2. To verify, manage, and restore your **Expense Insights Pro** entitlement across devices.
  3. To authorize optional **Google Drive Sync** backups to your linked Google Account.

### D. Purchase, Entitlement & Diagnostic Subscriber Data (RevenueCat & Google Play Billing)
* **Data Collected:** When you sign in and view, purchase, or restore **Expense Insights Pro** via **Google Play Billing** and **RevenueCat**, the following information is processed:
  * Your authenticated user identifier, display name, and email address.
  * Purchase and entitlement status, product tier, activation/expiration dates, and store purchase verification tokens/receipts.
  * Basic app and device attributes (device model, Android OS version, app version, device language, and Google Play storefront country/region) used to ensure purchase compatibility, regional pricing/eligibility, and customer support troubleshooting.
* **Purpose:** To verify legitimate purchases, synchronize and restore Pro access across devices, prevent unauthorized entitlement claims, and resolve billing or support issues.
* **Payment Security:** All monetary payments are processed exclusively by **Google Play Billing**. Expense Insights and RevenueCat **never** collect, process, or store your credit card numbers, debit card details, bank account credentials, or UPI PINs.

### E. Support Communications (Optional)
* **Data Collected:** When you contact us via **Settings > Contact Us** or email our support address, your device's email app opens a draft addressed to our support team containing your message and basic diagnostic context (email address, display name, Pro entitlement status, app version, device model, and OS version), which you can review and edit before sending.
* **Purpose:** Strictly to troubleshoot issues and respond to your support inquiries.

### F. Voice Input / Audio Data (Optional & Ephemeral)
* **Data Processed:** When you tap the microphone button to log transactions or ask questions by voice, your speech is processed in real time using Android's system speech-to-text service to convert speech into text.
* **Purpose:** Hands-free voice command and transaction entry.
* **Retention:** Ephemeral only. Expense Insights does **not** record, store, or transmit raw audio files to any server operated by Karmakar Developers.

---

## 4. Google Drive Sync & Google API Services Limited Use Disclosure

If you have **Expense Insights Pro** and explicitly enable **Google Drive Sync** (or trigger a manual backup/restore):

1. **Narrow Scope Requested (`drive.file`):**
   * The App requests only the non-sensitive OAuth 2.0 scope `https://www.googleapis.com/auth/drive.file`.
   * This scope grants Expense Insights access **only to the dedicated backup folder and backup file created by Expense Insights itself** within your Google Drive.
   * Expense Insights **cannot** view, read, modify, download, or delete any other personal files, photos, documents, or folders in your Google Drive.

2. **How Backup Data Is Transmitted & Used:**
   * Backup files are transmitted directly between your Android device and official Google Drive APIs over encrypted HTTPS.
   * Karmakar Developers cannot access your Google Drive account or read your backup files.
   * You can delete your backup data from within the App (**Settings > Google Drive Sync > Delete Data from Google Drive**) or revoke Google Drive permissions at any time via [Google Account Third-Party Access Settings](https://myaccount.google.com/permissions).

3. **Google API Services User Data Policy (Limited Use Statement):**
   * Expense Insights' use and transfer to any other app of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the **Limited Use** requirements.
   * Specifically, data accessed via Google APIs is used solely to provide and improve user-facing backup and authentication features within Expense Insights, is never transferred to third parties for advertising or monetization, and is never read by humans unless explicitly requested by you for support troubleshooting.

---

## 5. Android Device Permissions & Justification

Expense Insights follows the principle of **least privilege** and requests only permissions required for specific user-initiated features:

| Permission | Android Permission Name | Category | Purpose & How It Is Used |
| :--- | :--- | :--- | :--- |
| **Camera** | `android.permission.CAMERA` *(hardware optional)* | Runtime (Optional) | Requested only when you choose to take a photo of a receipt to attach to a transaction. Never accessed in the background. |
| **Microphone** | `android.permission.RECORD_AUDIO` | Runtime (Optional) | Requested only when you tap the microphone icon for voice-to-text transaction entry or assistant queries. Processed ephemerally. |
| **Notifications** | `android.permission.POST_NOTIFICATIONS` | Runtime (Optional) | Used on Android 13+ to send user-configured daily expense logging reminders and important alerts. |
| **Biometric Authentication** | `android.permission.USE_BIOMETRIC`, `android.permission.USE_FINGERPRINT` | Normal | Used when you enable **App Lock** in Settings. Authentication is handled entirely by Android's system security framework; the App never accesses raw biometric data. |
| **Exact Alarms** | `android.permission.SCHEDULE_EXACT_ALARM` | Alarm (Optional) | Used when granted to deliver your daily transaction reminder notification at the exact time you configure in Settings, with automatic fallback if unavailable. |
| **Boot Completed & Wake Lock** | `android.permission.RECEIVE_BOOT_COMPLETED`, `android.permission.WAKE_LOCK` | Normal | Used exclusively to reschedule active daily reminder alarms and scheduled Google Drive auto-sync tasks after device restarts. |
| **Network Access** | `android.permission.INTERNET`, `android.permission.ACCESS_NETWORK_STATE` | Normal | Used for optional Google Sign-In, Google Drive backup/restore, RevenueCat/Google Play purchase & entitlement verification, Play Store in-app updates, and opening external support/legal pages. |

You may revoke any runtime permission at any time via **Android Settings > Apps > Expense Insights > Permissions**. Core offline expense tracking and budgeting continue to work normally without them.

---

## 6. Home Screen Widgets

Expense Insights offers optional Android Home Screen Widgets (*Monthly Overview, Today's Spending, Quick Add Transaction, Budget Status, Top Categories, and Recent Transactions*). Widget data is read locally from your on-device storage and rendered on your device. No widget data is transmitted off your device.

---

## 7. Third-Party Services & SDKs

To provide authentication, purchase verification, cloud backup, and app updates, Expense Insights integrates trusted services that comply with Google Play Developer Policies:

* **Google Play Services & Google Identity Services:** Used for secure OAuth 2.0 Google Sign-In and token management.
* **Google Firebase Authentication:** Provided by Google LLC; used solely to authenticate optional user accounts via Google Sign-In.
* **RevenueCat (`RevenueCat, Inc.`):** Used as our purchase and entitlement management processor to verify Google Play in-app purchases, manage **Expense Insights Pro** status across devices, and support purchase restoration. RevenueCat processes data in accordance with the [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy).
* **Google Play Billing Library:** Used for secure in-app purchases and store receipt handling.
* **Google Drive API:** Used strictly for user-authorized backup and restoration of transaction data in your personal Google Drive (`drive.file` scope).
* **Google Play In-App Updates & In-App Review APIs:** Used to check for app updates and let you submit Google Play ratings/reviews.

Google services process data in accordance with the [Google Privacy Policy](https://policies.google.com/privacy) and [Firebase Privacy and Security Terms](https://firebase.google.com/support/privacy).

---

## 8. Google Play Data Safety Summary

To align transparently with the **Google Play Store Data Safety** section:

| Data Category | Collected (Off-Device) | Shared with Third-Party Processors | Purpose | Optional / User-Controlled |
| :--- | :--- | :--- | :--- | :--- |
| **Name & Email Address** | Yes *(only if you sign in with Google or email support)* | Yes *(shared with RevenueCat when signed in)* | Account management, Pro purchase/entitlement sync, customer support | Yes (App works offline without sign-in) |
| **Account User ID** | Yes *(only if you sign in with Google)* | Yes *(shared with RevenueCat when signed in)* | Authentication, fraud prevention, cross-device Pro restore | Yes |
| **Purchase & Entitlement History** | Yes *(only if you unlock or restore Pro)* | Yes *(processed via Google Play Billing & RevenueCat)* | App functionality, purchase verification, restoring Pro access | Yes |
| **Device & App Metadata (Device model, OS version, App version, Language, Storefront country)** | Yes *(only if you sign in with Google)* | Yes *(shared with RevenueCat when signed in)* | Purchase compatibility, diagnostics, regional storefront support | Yes |
| **Financial Info (Transactions, Budgets, Accounts)** | No *(stored locally on device; backed up only to your own Google Drive if enabled)* | No | Core app functionality, analytics, user-controlled Drive backup | Yes |
| **Photos (Receipt Attachments)** | No *(stored locally on device only)* | No | Attaching receipts to transactions | Yes |
| **Voice / Audio Input** | No *(processed ephemerally by system speech service)* | No | Voice-to-text transaction entry | Yes |

* **Encryption in Transit:** All network communication between the App and remote services (Google APIs, Firebase Authentication, Google Play, and RevenueCat) is encrypted in transit using HTTPS/TLS.
* **Protection at Rest:** Local financial records reside inside Android's private application sandbox, and cloud records managed by Google Drive, Firebase Authentication, and RevenueCat are protected with encryption at rest by those respective providers.

---

## 9. Data Retention & Your Deletion Rights (Account and Data Deletion Policy)

In compliance with Google Play's **Account and Data Deletion Policy**, you have full control to view, export, reset, or permanently delete your data and account:

### 1. Deleting Local Financial Data (In-App)
* **Reset All Local Data:** Navigate to **Settings > Reset App & Restart Setup** inside the App to immediately erase all local transactions, accounts, categories, budgets, and receipt attachments from your device.
* **Delete Individual Records:** You can edit or delete any transaction, account, category, budget, or recurring rule directly inside the App.
* **Uninstalling the App:** Uninstalling Expense Insights deletes the local database and all files stored inside the App's internal sandboxed directory.

### 2. Deleting Google Drive Backup Data
* **In-App Deletion:** Navigate to **Settings > Google Drive Sync > Delete Data from Google Drive** to permanently remove your backup file from Google Drive.
* **Google Account Revocation:** You can also delete the app's backup folder directly in Google Drive or revoke access at [https://myaccount.google.com/permissions](https://myaccount.google.com/permissions).

### 3. Deleting Your Account In-App (Recommended)
If you signed in with Google and wish to delete your account immediately inside the App:
* Open **Settings > Account & Profile Details > Menu (⋮) > Delete Account**.
* Confirming deletion permanently deletes your authentication account, clears your synced subscriber attributes (name, email, and device metadata) from RevenueCat, and resets local profile/entitlement status on your device.
* *(Note: Deleting your app account does not erase Google Play billing history or automatically issue refunds, which remain governed by Google Play.)*

### 4. Account & Data Deletion by Email Request (Outside the App)
* If you no longer have the App installed, email **[developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)** from your registered email address with the subject **"Account & Data Deletion Request - Expense Insights"**.
* We will verify your request and remove or anonymize associated account and subscriber records within **7 to 30 calendar days**, and confirm via email.
* **Legal & Billing Retention:** Where required by applicable tax, accounting, or anti-fraud laws, non-personal purchase transaction logs may be retained by payment processors as required by law.

---

## 10. Data Security Measures

We implement administrative and technical safeguards designed to protect your information:
* **Transport Layer Security (HTTPS/TLS):** Network traffic between the App and authorized external services is encrypted in transit.
* **Android OS Sandboxing:** Local databases and app preferences are isolated within Android's private application sandbox.
* **Integrity Safeguards:** Local entitlement and configuration states are protected with integrity checks to help prevent unauthorized modification.
* **Optional Biometric App Lock:** You can enable Fingerprint, Face Unlock, or Device PIN protection in **Settings > App Lock** to restrict unauthorized physical access to the App on your device.

---

## 11. Children’s Privacy (COPPA & Global Compliance)

Expense Insights is a general-audience personal finance tool and is **not directed to children under the age of 13** (or under 16 in the European Economic Area / UK, or the applicable age of digital consent in your jurisdiction).

We do not knowingly collect personal information from children. If you believe a child has provided personal information through the App, please contact us at **[developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)** and we will promptly delete it.

---

## 12. Your Privacy Rights (GDPR, CCPA, and DPDP Act)

Depending on your jurisdiction (including the EEA, UK, California, and India under the Digital Personal Data Protection Act), you may have statutory rights regarding your personal data:

* **Right of Access & Portability:** View your financial data inside the App and export your complete transaction history to **CSV** or **PDF** at any time via **Settings > Export Data**.
* **Right to Rectification:** Update your profile name, avatar, accounts, categories, and transactions directly in the App.
* **Right to Erasure ("Right to be Forgotten"):** Wipe local data in-app, delete Google Drive backups in-app, use **Delete Account** inside **Account & Profile Details**, or email **[developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)**.
* **Right to Withdraw Consent:** Sign out of Google, disable Google Drive Auto Sync, or revoke Android permissions at any time without losing core offline functionality.

To exercise any of these rights, contact us at **[developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)**.

---

## 13. Changes to This Privacy Policy

We may update this Privacy Policy periodically to reflect new features, updated service providers, or changes in applicable laws and Google Play policies. When we make changes:
* We update the **"Last Updated"** date at the top of this Privacy Policy.
* Material updates are communicated through the App's **About > Privacy Policy** link or release notes.
* Continued use of Expense Insights after an updated Privacy Policy takes effect constitutes acceptance of the revised policy.

---

## 14. Contact Us

If you have any questions, concerns, complaints, or data deletion/access requests regarding this Privacy Policy, please contact us:

* **Developer:** Karmakar Developers  
* **Support Email:** [developers.karmakar@gmail.com](mailto:developers.karmakar@gmail.com)  
* **App Name:** Expense Insights  
* **Website:** [https://karmakar-developers.github.io/Apps/expense-insights/index.html](https://karmakar-developers.github.io/Apps/expense-insights/index.html)  
* **FAQs:** [https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-faq.html](https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-faq.html)  
* **Privacy Policy URL:** [https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-privacy.html](https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-privacy.html)  
* **Terms of Service URL:** [https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-terms.html](https://karmakar-developers.github.io/Apps/expense-insights/expense-insights-terms.html)  
