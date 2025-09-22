# 🎬 PREFLIX

![Hero Banner](./public/hero.png)

A modern web application to **discover, search, and explore movies** effortlessly. Built with **React**, **Tailwind CSS**, and **Appwrite**, powered by **TMDB API**.  

---

## 🚀 Features

- 🔍 **Real-time movie search** with debounce to reduce unnecessary API calls  
- 📈 **Trending movies section** based on popularity and user searches  
- 💾 **Search analytics** tracked via Appwrite backend  
- 🖼️ **Responsive movie cards** with posters and titles  
- ⏳ **Loading indicators** for smooth user experience  
- ⚠️ **Error handling** for failed API requests  

---

## 🛠️ Technologies Used

- **Frontend:** React, Tailwind CSS  
- **Backend:** Appwrite (for search tracking and analytics)  
- **API:** The Movie Database (TMDB) API  
- **Utilities:** `react-use` for debounce  

---

## 🖥️ Demo

Try the app locally to explore movies in real-time and view trending searches.

---

## ⚡ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/<repo-name>.git
```
---
Navigate into the project folder:
```
cd movie-app-with-search
```
---
Install dependencies:
```
npm install
```
---
Create a .env file and add your API keys:
```
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
```
---
Start the development server:
```
npm run dev
```
---
>## 📝 Usage

Type a movie name in the search bar to see real-time results.

Scroll down to view trending movies based on search popularity.

Click on any movie card to explore details (if implemented).

---
>## 📊 Backend (Appwrite)

Tracks search terms and count.

Stores movie poster and ID for trending analytics.

Top searched movies appear in the trending section.

---

>## 🌟 Contribution

Feel free to fork the repository and submit pull requests!

Improve UI/UX.

Add more movie details (ratings, overview, release date).

Implement pagination or infinite scroll.

---

<br>

<span style="font-size:20px; font-weight: 900;">Made with ❤️ by Prajwal</span>

