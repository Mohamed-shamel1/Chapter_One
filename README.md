# Chapter One Tech Screen: Task Manager App

## 📱 Overview
[cite_start]This project is a simple Task Manager application built with React Native for the Chapter One Tech Screen[cite: 2]. [cite_start]The primary objective is to demonstrate frontend development skills, user interaction, and state management by allowing users to efficiently manage their daily tasks[cite: 3, 4, 5]. 

The architecture of this app emphasizes clean code, separation of concerns, and a scalable folder structure.

## ✨ Features
* [cite_start]**Add Task:** Users can easily add a new task with a brief description[cite: 11].
* **Mark as Complete:** Users can tap a task to mark it as complete. [cite_start]The app provides clear visual feedback (strikethrough text and color dimming) to distinguish completed tasks from incomplete ones[cite: 12, 17].
* [cite_start]**Delete Task:** Users can instantly remove a task from the list using the "Delete" button[cite: 13].
* [cite_start]**Task List:** All tasks (both complete and incomplete) are displayed in an optimized list view using `FlatList`[cite: 14].
* [cite_start]**Dynamic Theme Support (Bonus):** The UI automatically adapts to the user's device settings (Dark/Light mode) for an intuitive and responsive user experience[cite: 38].
* **Clean Architecture:** The application logic is decoupled from the UI using a custom hook (`useTasks`), and the interface is broken down into reusable components (`TaskInput`, `TaskItem`).

## 🛠️ State Management
[cite_start]As per the project requirements, this application relies entirely on **local component state** to manage tasks (`useState` hook)[cite: 19]. [cite_start]No external storage or advanced state management solutions (like Redux or Zustand) were implemented, demonstrating a solid understanding of fundamental React Native state and props[cite: 19, 20, 21].

## 🚀 Instructions for Setting Up and Running
[cite_start]Follow these steps to run the application locally on your machine[cite: 24]:

1. **Clone the repository:**
   ```bash
   git clone (https://github.com/Mohamed-shamel1/Chapter_One.git)
   cd task-manager

## 2. **Install dependencies:**
   ```npm install```

## 3. **Start the development server:**
   ```npx expo start```

## 4. **Run the App:**

1. Download the **Expo Go** app on your iOS or Android physical device.
2. Scan the QR code presented in your terminal to run the app live.
3. Alternatively:
   - Press **`a`** to open it in an **Android Emulator**.
   - Press **`i`** to open it in an **iOS Simulator** (if configured).

---

## 📚 Third-Party Libraries

To strictly adhere to the project constraints and focus on core React Native concepts, the use of external libraries was kept to an absolute minimum.

- **Expo (`expo` / `expo-router`)**  
  Used strictly as the recommended starter template for scaffolding and environment setup.

- **React Native Core UI**  
  The app features a clean and intuitive user interface built entirely using the default UI components provided by React Native:
  - `View`
  - `Text`
  - `TextInput`
  - `TouchableOpacity`
  - `FlatList`

No external UI libraries (such as **NativeBase** or **UI Kitten**) were used.
