# React + Tailwind

# 📚 Know Your Book

**Know Your Book** is an interactive web application built with **React + TypeScript + Tailwind CSS**, designed to help you explore and discover books effortlessly.  
It fetches data from the **Open Library API** and displays books with cover images, author names, publication years, and publishers.

---

## 🌟 Features

- 🔍 **Search by Book Title or Author**
- 🗓️ **Filter by Year (optional)**
- 📖 **Click a Book to View Detailed Info**
- 🖼️ **Beautiful, Responsive, and Minimal UI**
- 🚫 **Graceful “No Books Found” Message**
- ⚡ Built with **React + Tailwind CSS**
- 🌈 Hosted and Developed on **CodeSandbox**

---

## 🧠 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React (TypeScript)** | Frontend framework |
| **Tailwind CSS** | Styling and responsive design |
| **Open Library API** | Source for book data |
| **Vite** | Fast development bundler |

---

## 🚀 How It Works

1. Enter a **book title** or **author name** in the search bar.  
2. (Optional) Add a **year** to filter results.  
3. Click **Search** — the app fetches matching books from the Open Library API.  
4. Click any book to open a **detail modal** with:
   - Title  
   - Author  
   - Publisher  
   - Year  
   - Preview link on OpenLibrary  

---

## 🧩 Folder Structure

src/
├── App.tsx # Main component with search logic
├── index.css # Tailwind styles
├── main.tsx # Entry point
└── vite-env.d.ts # TypeScript environment definitions

