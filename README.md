# Mantra

Teach what you know. Learn what you love. With Mantra.

Mantra is a mobile application built with React Native and Expo, designed as a space for university students to share knowledge, find study buddies, and connect with partners for competitions or projects, both within one campus and across campuses. The project is currently in the **UI slicing** stage with lightweight logic using dummy data.

## Key Concepts & Features

* **Knowledge Sharing & Academic Discussion**: A collaborative space for students to exchange knowledge within their own campus or across campuses.
* **Campus Email Verification**: Keeps the community exclusive to verified active students.
* **Profile, Skill Tagging & Portfolio**: Showcases skills and past work to make finding the right partner easier.
* **Partner Matching**: Connects peers looking for study sessions, competition teams, or project collaborations based on specific needs.
* **Chat & Meetup Scheduler**: Bridges online chats into real-world study or collaboration sessions.

## Visual Direction

Mantra features a **neo-brutalism** interface paired with playful character illustrations. UI designs and visual assets are crafted in Figma.

## Tech Stack

* React Native
* Expo (SDK 58)
* TypeScript
* Preview via Expo Go (mobile) & Web

## Project Structure

```text
Mantra/
├── assets/             # Illustrations, images, and static assets
├── scripts/            # Project helper scripts
├── src/                # Main source code and UI screens
├── .gitignore
├── AGENTS.md
├── app.json            # Expo configuration
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

## Getting Started

1. Clone the repository and move into the project folder:
   ```bash
   git clone [https://github.com/FarrosAbhista/Mantra.git](https://github.com/FarrosAbhista/Mantra.git)
   cd Mantra
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   * For mobile preview with **Expo Go** (scan the QR code in your terminal):
     ```bash
     npx expo start
     ```
   * For browser preview (**web**):
     ```bash
     npx expo start --web
     ```

## Environment Variables

* `.env` and `.env*.local` are already ignored via `.gitignore`.
* No `.env` file is required during the current UI slicing stage.
* Once connected to a backend or API, do not store sensitive credentials (such as database passwords or private keys) in variables prefixed with `EXPO_PUBLIC_`, as their values are bundled into the built app.

## Git Collaboration Workflow

* Always run `git pull origin main` before starting a new task.
* Work on separate branches per feature or screen (for example: `slicing-ui`, `feat/home-ui`).
* Open a Pull Request to merge changes into `main`.
* Whenever new packages are added after a `git pull`, run `npm install` again to keep dependencies in sync.

## Team

* **Farros Abhista** ([@FarrosAbhista](https://github.com/FarrosAbhista)) - Maintainer
* **byn** ([@MuhamadAbyanN](https://github.com/MuhamadAbyanN)) - Collaborator

## License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.