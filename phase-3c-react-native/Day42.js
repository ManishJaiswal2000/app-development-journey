// Day 43: 3B Expo setup (part 1)

Phase 3A is done and the cheat sheet is in place, so we move to 3B. I checked the current Expo docs first, because Rule 14 says not to rely on old information.


🎯 Today's Goal
Create your first React Native project and see it running on your own phone.


🧠 Concept
Expo is a toolkit on top of React Native. It runs a small development server on your laptop and shows your app live on your phone through the Expo Go app. You write JavaScript, save, and the phone updates.


🌎 Real-world analogy
Your laptop is a TV studio and Expo Go is a TV. The studio (the dev server) broadcasts, and the TV (your phone) shows whatever is currently being made.


🔍 Things to know before you start
During an SDK transition period, create-expo-app@latest without a template flag can create a project one SDK version behind the newest, and for Expo Go on a physical device you should use that older project. The docs disagree on which SDK number applies today, so Expo Go's version must match your project's SDK. If your phone shows a version-mismatch error, don't panic. Copy the exact message and bring it to me. 
expo
Your phone and computer must be on the same Wi-Fi network. If the app won't load even then, stop the server with Ctrl + C and restart it with npx expo start --tunnel. 
expo

You already chose a simple folder like C:\dev (not OneDrive), so we'll use it.
📝 Your task (only these steps)
Install Expo Go on your phone from the Play Store or App Store.
Open PowerShell and run:
powershell
cd C:\dev
npx create-expo-app@latest my-first-app
cd my-first-app
npx expo start
A QR code will appear in the terminal.
Android: open Expo Go and tap "Scan QR code".
iPhone: use the normal Camera app.
Confirm the app opens on your phone.


If it fails, follow your Debugging Rule and send me:

The command you ran
The error message
What you expected
What actually happened



🧪 Challenge (only after it works)
In the terminal, press w to open the same app in your browser. Then tell me what you notice about how one project can run in two places.

✅ Checkpoint
Answer in your own words:

What does npx create-expo-app do?
What does npx expo start do?
Why must your phone and laptop be on the same Wi-Fi?


