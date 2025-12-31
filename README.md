# 👥 Dream Team - React Router Practice

A lightweight, high-performance team directory built as a dedicated practice project to master **React Router 7**. This project focuses on the core mechanics of navigation, dynamic URL segments, and state persistence in a Single Page Application (SPA).

## 🎯 Practice Goals

The purpose of this project was to move beyond basic routing and implement:

- **Dynamic Segment Matching**: Using the URL to drive UI content via `useParams`.
- **Navigation Logic**: Implementing zero-refresh page swaps using the `<Link>` component.
- **Data Mapping**: Linking URL parameters to local data objects for "Detail View" logic.

## ✨ Features

- **Dynamic Profile Pages**: A single `Member` component that renders unique data based on the URL parameter (e.g., `/team/rayhan`).
- **Instant Navigation**: Fast, client-side routing that maintains a "snappy" user experience.
- **Safety Handling**: Built-in logic to handle "Member Not Found" states for invalid URLs.
- **Modern UI**: Fully responsive design built with **Tailwind CSS**.

## 🛠️ Tech Stack

- **React 18** (Vite)
- **React Router 7**
- **Tailwind CSS**
- **JavaScript (ES6+)**

## 📂 Project Structure

- **`App.jsx`**: The central roadmap defining all application routes.
- **`Team.jsx`**: Maps through data to generate dynamic navigation links.
- **`Member.jsx`**: Uses `useParams` to grab URL data and display specific member bios.
- **`data.js`**: A centralized local "database" of team information.
