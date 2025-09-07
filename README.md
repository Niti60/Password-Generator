# 🔑 Password Generator

A lightweight, responsive **Password Generator Web App** built with **HTML, CSS (Tailwind + custom styles), JavaScript, and Font Awesome icons**.

This tool allows users to instantly generate random secure passwords, validate input length, and copy the password to their clipboard with visual feedback.

---

## 🚀 Features

### 1. **Password Length Input**

* Enter the desired password length.
* Restricted to **numeric input** only.
* Input box includes placeholder hint (e.g., `Enter length (e.g. 8)`).

### 2. **Password Generation**

* Generates a random password with:

  * ✅ Uppercase letters (A–Z)
  * ✅ Lowercase letters (a–z)
  * ✅ Numbers (0–9)
  * ✅ Special characters (`! @ # $ % ^ & * ( ) - _ = + { } [ ] < > ? ~`)
* Displays the password in a styled box.
* Clears the input after generation.
* Maximum length allowed: **12 characters**.

### 3. **Validation Rules**

* If input is empty → alert: *"Please Enter The Length Of Password"*.
* If input > 12 → alert: *"Are You Serious You want {len} digit long password?"*.

### 4. **Copy to Clipboard**

* Copy icon (`fa-copy`) is displayed beside the password.
* Clicking it:

  * Copies password via `navigator.clipboard.writeText()`.
  * Icon changes to `fa-clipboard-check` ✅ for success feedback.
  * Resets back to `fa-copy` after 1.5 seconds.
* If no password generated → alert: *"⚠️ No password to copy!"*.

### 5. **Responsive UI (Tailwind + CSS)**

* Clean, modern UI with Tailwind utilities.
* Custom styles in `style.css` for enhancements.
* Fully mobile-friendly design.

---

## 📂 File Structure

```
password-generator/
│
├── index.html     # Main structure (HTML + Tailwind + Font Awesome)
├── style.css      # Custom styling overrides / animations
└── script.js      # Core JavaScript logic
```

---

## 🛠️ Technologies Used

* **HTML5** – Structure
* **Tailwind CSS** (via CDN) – Utility-first styling
* **Custom CSS** (`style.css`) – Animations & overrides
* **Font Awesome** – Icons
* **Vanilla JavaScript** (`script.js`) – Functionality

---

## 📋 How to Use

1. Clone/download this repository.
2. Open `index.html` in a browser.
3. Enter a number ≤ 12 for password length.
4. Click **Generate** → A password is displayed.
5. Click the copy icon → Password is copied ✔️.

---

## 📸 Example Workflow

1. Enter: `10`
2. Click **Generate** → Password: `!aG4X@9mQd`
3. Click copy icon → Copied to clipboard ✅

---

## ⚡ Future Enhancements

* [ ] Add toggle for including/excluding numbers, symbols, uppercase.
* [ ] Allow password length > 12.
* [ ] Add dark mode toggle.
* [ ] Improve UI with fade-in/out animations on copy icon.