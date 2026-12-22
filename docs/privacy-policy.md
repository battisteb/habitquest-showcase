---
title: Privacy Policy — KotoQuest
lang: en
base: privacy-policy
---

# KotoQuest — Privacy Policy

*Last updated: December 22, 2026*

KotoQuest, formerly HabitQuest ("the app") is published by **Battiste Boungo** ("we"). This policy explains what data the app collects, why, and the choices you have. Contact: **batto060504@gmail.com**.

## 1. Data we collect

| Data | Why | Where it is stored |
|---|---|---|
| Email address and password (hashed) | Create and secure your account | Supabase (authentication) |
| If you choose "Sign in with Apple" (iOS): the email address (or Apple's private relay address if you hide yours) and name Apple shares | Create and sign in to your account (we keep the email; the app does not use your Apple name) | Supabase (authentication) |
| If you choose "Continue with Google": the email address, name and profile picture link Google shares | Create and sign in to your account (we keep the email; the app does not use your Google name or picture) | Supabase (authentication) |
| Username, avatar colors, level, XP, gold, equipped items | Run the game and show your hero to your friends | Supabase |
| Habits, completions, streaks, optional completion notes | Core habit-tracking features | Supabase, and cached on your device |
| Your mood of the day (1 to 5), only if you log it | Show you which habits go with a better mood, in your own stats; never shared or shown to anyone else | Supabase |
| Only if you link a quest to Apple Health or Health Connect (iPhone, Android): which measure the quest is linked to (steps, sleep, exercise minutes or water) | Check the quest by itself when the goal is reached | Supabase (the link only; your health data stays on your phone, see below) |
| Only if you use Koto, the AI coach (Premium): your quest names, schedules, reasons, anchors and mini versions, the days you did them over the last 4 weeks, your streaks, your moods and completion notes of the last 14 days, and what you write to Koto | Generate Koto's advice, when you open one of his cards or write to him | Sent to Anthropic to generate the answer; the answers and your conversation stay on your device; the number of requests per day is counted on Supabase |
| Friends, duels, challenges, in-app notifications | Social features | Supabase |
| Time zone (e.g. Europe/Paris) and app language | Count streaks and daily limits on your local day; send notifications and e-mails in your language | Supabase |
| Platform you last used (web, iPhone or Android) and when you last opened the app | Aggregate usage statistics (e.g. how many players use Android); never shown to other players | Supabase |
| In-app activity events, only once we turn this feature on: for example that you opened the Premium screen and from where, started a trial or a purchase, or viewed a recap; how far you went through the welcome screens and the guided tour, your optional answer to "How did you hear about us?", and when you created or validated a quest (not its name); and which version of a screen you saw when we compare two versions (A/B test) | Understand what helps players and improve the app; never shown to other players, never sold or shared | Supabase |
| Push notification token | Send reminders and game notifications | Supabase |
| Notification settings: reminder times, tone, quiet hours, friends' notifications on or off, "Offers and promotions" notifications (off until you turn them on) | Send reminders at the right time, never during your quiet hours | Supabase, and on your device |
| Messages you send to Support, with the app version, platform and language; if you report a player, their ID and username | Answer you, fix problems and moderate public usernames and profiles | Supabase |
| The players you blocked | Stop showing them to you (friends, leaderboard, search) and prevent friend requests between you; only you see this list | Supabase |
| On kotoquest.com, only if you join the waitlist: your email address, the site language and your consent | Send you one e-mail when the apps are available | Supabase |
| Your email address, username, language, the name of your first quest, and whether you completed one | The day after sign-up, if you have not completed a quest yet and cannot get phone notifications: one e-mail saying your first quest is waiting. Sent once, with no ads and no Premium offer; every such e-mail has a one-click unsubscribe link, and you can turn them off in Settings → E-mails | Supabase, Resend |
| Purchase history and subscription status | Unlock Premium | RevenueCat, Apple / Google |
| Advertising identifier (IDFA / Android advertising ID) — **only if you agree** (Google's consent form in the European Economic Area, the UK and Switzerland; and App Tracking Transparency on iOS) | Show ads to free users | Google AdMob |

When the app or the website hits an error, a technical report is sent to Sentry so we can fix it: the error and where it happened in the code, the app version, the device or browser model and the operating system. These reports contain no name, e-mail, habits or messages (personal data collection is turned off). We do not use third-party analytics SDKs (the activity events above stay on our own servers), and we do not sell your data.

### Koto, the AI coach (Premium)

Koto is an artificial intelligence. When you open one of his cards or write to him, and only after you have agreed in the app, the data listed above is sent to Anthropic, which writes his answer with its Claude model. Your e-mail address and username are not sent. Anthropic acts as our processor: it uses this data only to answer, and under its commercial terms it does not use it to train its models ([privacy](https://www.anthropic.com/legal/privacy)). Anthropic is based in the United States; the transfer is covered by its data processing terms, which include the European Commission's standard contractual clauses. Koto only suggests: a change to your quests is made only when you tap it. His answers can be wrong and are not medical advice. You can withdraw your agreement at any time from Koto's page; nothing is sent to Anthropic after that.

### Apple Health and Health Connect

On iPhone and Android, you can link a quest to Apple Health (HealthKit) or Health Connect so it checks itself, for example "Walk 8,000 steps". The app then asks your permission and only reads the four measures it needs: steps, sleep, exercise minutes and water. It never writes anything to Apple Health or Health Connect, and it reads nothing in the background.

These values are read and compared with your goal **on your phone only**. They are kept on your device for the current day, then replaced. They are never sent to our servers or to any third party (not to Koto, Anthropic, Sentry, advertising or analytics), never used for advertising or marketing, and never sold. The only things that reach our servers are which measure a quest is linked to and, when the goal is reached, that the quest was done, exactly as when you check it by hand.

You can unlink a quest at any time (Settings → Health, or the quest's menu) and remove the access in the Health app (Sharing → Apps) or in Health Connect. The use of information received from Health Connect adheres to the Health Connect Permissions policy, including the Limited Use requirements.

## 2. Advertising and tracking

The app shows no banners and no imposed full-screen ads. Free users can choose to watch a rewarded ad served by Google AdMob, for example to earn a streak freeze: no ad plays unless you ask for one. In the European Economic Area, the UK and Switzerland, the app shows Google's consent form (a certified consent management platform) before the first ad: ads are personalized only if you agree, otherwise only non-personalized ads are requested. You can change your choice at any time in Settings → Subscription → Ad privacy. On iPhone, the app also asks your permission (App Tracking Transparency) before any personalized ad; if you decline, only non-personalized ads are requested. When an ad is requested, Google also processes your approximate location (deduced from the IP address), your interactions with ads and technical diagnostics. Premium users see no ads. See [Google's privacy policy](https://policies.google.com/privacy).

## 3. Legal bases

- **Performance of the contract** (the Terms of Use): account, sign-in, the game, habits, social features, game notifications, Support, purchases and Premium, Koto when you use it.
- **Legitimate interest**: error reports (Sentry), usage statistics and in-app events, moderation (reports, blocks), security and anti-cheat, the single first-quest e-mail (you can object at any time: the link in the e-mail or Settings → E-mails).
- **Consent**: personalized ads, "Offers and promotions" notifications, the website waitlist, Apple Health and Health Connect, sending your data to Anthropic for Koto. You can withdraw each consent at any time in the app or by writing to us.

## 4. Transfers outside the European Union

Some processors are based in, or may process data in, the United States: Supabase (a US company), Anthropic, RevenueCat, Expo, Resend, Google (AdMob, sign-in) and Apple. These transfers rely on the EU–US Data Privacy Framework when the provider is certified, and otherwise on the European Commission's Standard Contractual Clauses included in their data processing terms. Sentry's error reports are hosted in the European Union.

## 5. Third-party processors

- **Supabase** — database, authentication and server functions ([privacy](https://supabase.com/privacy))
- **Anthropic** — Koto's answers (AI coach, Premium), only if you use it ([privacy](https://www.anthropic.com/legal/privacy))
- **RevenueCat** — subscription management ([privacy](https://www.revenuecat.com/privacy))
- **Google AdMob** — advertising ([privacy](https://policies.google.com/privacy))
- **Sentry** — error and crash reports, stored in the European Union ([privacy](https://sentry.io/privacy/))
- **Expo** — push notification delivery and website hosting ([privacy](https://expo.dev/privacy))
- **Resend** — account e-mails such as password reset, and the one first-quest e-mail ([privacy](https://resend.com/legal/privacy-policy))
- **Apple / Google** — payments through the App Store and Google Play
- **Apple** — sign-in, only if you choose "Sign in with Apple" ([privacy](https://www.apple.com/legal/privacy/))
- **Google** — sign-in, only if you choose "Continue with Google" ([privacy](https://policies.google.com/privacy))

## 6. Who can see your data

Other players can find you by username and see your public profile: username, avatar and equipped items, level, XP, rank, gold, best streak and sign-up date (global leaderboard, friend search). Your friends also see your duel and challenge results. Your habits, notes, time zone, subscription and Support messages are private. Your conversation with Koto is private too. You can report or block a player from their public profile.

## 7. Retention and deletion

We keep your data while your account exists. Koto's answers and your conversation with him are kept on your device and erased when you sign out; Anthropic keeps what it receives only for the limited time set by its terms. Waitlist addresses are used once, for the launch e-mail, then deleted; you can ask us to remove yours earlier at any time. You can delete your account at any time from **Settings → Delete my account**: your account and all associated data are permanently erased from our servers. An active subscription must be cancelled separately in your App Store or Google Play settings.

## 8. Your rights

Under the GDPR and similar laws, you can access, correct, export or delete your data, and object to its processing. Contact us at **batto060504@gmail.com**. You may also lodge a complaint with your data protection authority (in France: the CNIL).

## 9. Children

KotoQuest is not directed at children under 13 (under 14 in South Korea, where the Personal Information Protection Act sets that age) and we do not knowingly collect their data.

## 10. Changes

We will update this page if the policy changes and change the "Last updated" date above.
