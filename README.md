# 🏡 Mini Property Finder

A **mini property finder web application** built using **React** and **Parcel**, inspired by platforms like **99acres**.  
Users can browse property listings, navigate through pages with **React Router**, and experience smooth scrolling with **React Scroll**.  
The project also integrates **Lucide React** icons and is styled using **Tailwind CSS** for a modern, responsive UI.

---

## ⚡ Requirements

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

---

## 🚀 Installation & Setup

1. Clone this repository or download the source code:
   ```bash
   git clone <repo-url>
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   > If `npm start` doesn’t work, you can use:
   ```bash
   npx parcel index.html
   ```

4. Open the app in your browser:
   ```
   http://localhost:1234
   ```

---

## 📦 Build for Production

To create an optimized build:

```bash
npm run build
```

or

```bash
npx parcel build index.html
```

The production build will be available inside the **`dist/`** folder.

---

## 🛠️ Tech Stack

- **React 19.1.1**
- **React DOM**
- **React Router DOM 7** – for navigation
- **Parcel 2** – bundler
- **Tailwind CSS** – styling
- **Lucide React** – icons
- **React Scroll** – smooth scrolling

---

## 📌 Project Structure

```
frontend/
│── index.html        # Entry point
│── main.jsx          # React root file
│── src/              # All React components & styles
│   ├── App.jsx
│   ├── index.css
│   └── ...
│── package.json
```

---

Otherwise use below link to directly run on browser
https://minipropertyfinder.netlify.app/