export const GIMBLY_PRIVACY_UPDATED = 'November 30, 2026';

export const GIMBLY_PRIVACY_MD = `This Privacy Policy explains how Gimbly, the Android AI agent app made by RanEddie Studio ("RanEddie", "we", "us"), handles your information. The general [RanEddie Privacy Policy](/privacy) also applies to your RanEddie ID.

## Summary
- Gimbly runs on your device. We don't run servers that receive your commands, screen content, messages or API keys.
- When you give Gimbly a command, it sends that command, and the screen content it needs, directly from your device to the AI provider you choose.
- Your API keys are stored only on your device, encrypted.
- Gimbly has no ads, no analytics and no tracking, and we don't sell your information.

## Information Gimbly handles
**Stored only on your device**
- AI provider API keys, encrypted with the Android Keystore (AES-256-GCM).
- Your settings, chat history, macros, scheduled routines and execution logs, in a local database.
- App backups are turned off, so this data isn't copied to cloud backups.

**Processed on your device to carry out your commands**
- **Screen content:** with the Accessibility Service on, Gimbly reads what's on screen (text and layout) and can take screenshots so the AI can see the app it's operating.
- **Notifications:** with Notification Access on, Gimbly reads active notifications and can send inline replies when you ask.
- **Messages, calls and calendar:** Gimbly sends SMS, places calls and reads or creates calendar events only when a command needs it. By default it asks you to confirm with your fingerprint or PIN first.
- **Microphone:** used only while you dictate a voice command. Speech is converted to text by your device's speech recognition service (for example Google), under that provider's terms.
- **Clipboard and device status:** read or written only when a command needs it.

## AI providers
Gimbly works with the AI provider you choose and connect with your own API key: Google Gemini, Anthropic Claude, OpenAI, OpenRouter, SiliconFlow, or a custom endpoint you enter. When you run a command, Gimbly sends that provider your command, the relevant screen content or screenshots, and the results of earlier steps. That data goes straight from your device to the provider and is handled under the provider's own privacy policy and terms. RanEddie doesn't receive it. Use a provider you trust, and avoid asking Gimbly to handle sensitive information you don't want shared with that provider.

## Accounts
You can sign in with a RanEddie ID, which is provided through Clerk under the [RanEddie Privacy Policy](/privacy), or use Gimbly with a local Device Account that stays on your phone. Your API keys and chats aren't uploaded to your RanEddie ID.

## Accessibility Service disclosure
Gimbly uses the Android Accessibility API to read the screen and to tap, type, scroll and swipe for you, which is how it carries out the tasks you ask for. It acts only on commands you give or routines you schedule. You can stop it at any time with the floating STOP button, the notification's Stop button or the master switch in Settings, or by turning the service off in Android settings. Gimbly doesn't use the Accessibility API to collect data for advertising or for any purpose other than carrying out your commands.

## Data retention and deletion
Everything Gimbly stores stays on your device until you delete it. You can clear chats in the app, remove API keys in Settings, or uninstall Gimbly to erase all local data. To delete your RanEddie ID, use the [Account Center](https://id.raneddie.com/account).

## Children
Gimbly isn't intended for children under 13.

## Security
API keys are encrypted at rest, connections to AI providers use HTTPS, and sensitive actions can require biometric or PIN confirmation. No system is perfectly secure, so keep your device locked and your API keys private.

## Changes to this policy
We may update this policy. If we make important changes, we'll announce them on this page.

## Contact
Questions about Gimbly and privacy: [contact@raneddie.com](mailto:contact@raneddie.com) with "Gimbly Privacy" in the subject.`;
