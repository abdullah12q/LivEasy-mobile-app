# 🏡 LivEasy

A full-stack real estate mobile application built with **React Native (Expo Router)** and **Appwrite**.  
Users can browse property listings, view detailed information with images, galleries, and reviews, and connect with agents.  
The app features **Google OAuth authentication**, a clean modern UI, and a scalable Appwrite backend.

---

## ✨ Features

- 🔑 **Authentication** – Google OAuth2 login powered by Appwrite
- 🏠 **Property Listings** – Browse and search properties with images, price, and details
- 👤 **Agents** – Each property is linked to an agent with profile, avatar, and contact info
- ⭐ **Reviews** – Ratings and user reviews for each property
- 🖼 **Gallery** – Property image galleries
- 📍 **Location** – Property addresses and geolocation preview
- 🎨 **Modern UI/UX** – Tailwind-like styling, responsive for iOS and Android

---

## 🛠️ Tech Stack

- **React Native** (Expo Managed Workflow)
- **Typescript** for type safety
- **Tailwind CSS (Nativewind)** for styling
- **Expo Router** (Stack + Tabs navigation)
- **Appwrite Backend** (Database, Authentication, OAuth2, Storage)

---

## 📱 Screenshots

<p align="left">
  <img src="./assets/screenshots/login.png" alt="Login Screen" width="200" />
  <img src="./assets/screenshots/home.png" alt="Home Screen" width="200" />
  <img src="./assets/screenshots/explore.png" alt="Explore Screen" width="200" />
  <img src="./assets/screenshots/details.png" alt="Details Screen" width="200" />
  <img src="./assets/screenshots/profile.png" alt="Profile Screen" width="200" />
</p>

---


## 📂 Project Setup

### Prerequisites

- Node.js (>= 20)
- Expo CLI
- Appwrite project set up with:
  - Database collections: `properties`, `agents`, `reviews`, `galleries`
  - OAuth2 (Google) configured in Appwrite Console

---

Clone the repo:

```bash
git clone https://github.com/your-username/LivEasy-mobile-app.git
cd LivEasy-mobile-app
```

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npx expo start
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory with:

```
EXPO_PUBLIC_APPWRITE_ENDPOINT=your_appwrite_endpoint
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
EXPO_PUBLIC_APPWRITE_BUCKET_ID=your_bucket_id
EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_db_id
EXPO_PUBLIC_APPWRITE_AGENTS_TABLE_ID=your_agents_table_id
EXPO_PUBLIC_APPWRITE_GALLERIES_TABLE_ID=your_galleries_table_id
EXPO_PUBLIC_APPWRITE_REVIEWS_TABLE_ID=your_reviews_table_id
EXPO_PUBLIC_APPWRITE_PROPERTIES_TABLE_ID=your_properties_table_id
```

---

## 👨‍💻 Acknowledgments

- **JS Mastery** – for Figma design, icons, and assets

---
