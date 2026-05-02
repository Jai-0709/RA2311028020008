# Campus Notification System

## Overview

This project is a simple notification system built using React and TypeScript. It fetches notifications from an API and displays them in a clean format. The main goal is to organize notifications based on importance and make them easy to view and manage.

---

## Features

* Fetches notifications from an API using an access token
* Sorts notifications based on priority:

  * Placement (highest)
  * Result
  * Event (lowest)
* If two notifications have the same type, the latest one is shown first
* Allows filtering by type (All, Event, Result, Placement)
* “Top 10” button to quickly view the most important notifications
* Click on a notification to mark it as read/unread
* Read notifications are shown in a faded (grey) style
* Works on both desktop and mobile screen sizes
* Uses fallback data if the API is not available

---

## How It Works

When the app loads, it fetches notifications from the API.
The data is then processed and sorted based on priority and time.

Users can:

* Filter notifications using the dropdown
* View only the top 10 important notifications
* Click items to mark them as read or unread

All updates are reflected instantly in the UI.

---

## Project Structure

```id="7qjth6"
RA2311028020008/
 ├─ logging_middleware/
 ├─ notification_app_be/
 ├─ notification_app_fe/
 │   ├─ src/
 │   ├─ screenshots/
 ├─ notification_system_design.md
 ├─ README.md
```

---

## Technologies Used

* React (with Vite)
* TypeScript
* JavaScript (for backend logic)
* Basic CSS for styling

---

## How to Run the Project

```bash id="e5p6k9"
cd notification_app_fe
npm install
npm run dev
```

After running, open the URL shown in the terminal.

---

## Screenshots

The project includes:

* Desktop view
* Mobile responsive view

---

## Notes

* A valid access token is required to fetch data from the API
* If the API fails, fallback data is used so the app still works

---

## Status

This project is completed and meets the required functionality.
