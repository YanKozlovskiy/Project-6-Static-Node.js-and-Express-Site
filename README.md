# Project Update: UI Enhancements & Error Handling

This file highlights the extra credit portion of the assignment.

---

## 🎨 UI Enhancements
* **Fonts:** Changed font families.
* **Visual Depth:** Added **text-shadow** properties to headers and primary UI elements to improve contrast against background elements.
* **Color:** Changed the text color of different elements.

---

## 🛠 Error Handling & Testing
We have refined how the application handles server and routing issues:

### 1. Mock 500 Server Error
For development and testing purposes, a manual trigger for a **500 Internal Server Error** has been created.
* **Route:** `/500test`
* **Behavior:** Triggers the 500 server error.

### 2. Global 404 Handling
All undefined or non-existent routes are now automatically captured.
* **Behavior:** Any request to a path that does not exist will be redirected to a custom **404 Not Found** page.

---