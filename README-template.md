# Rock, Paper, Scissors Game 🎮

This is a solution to the **Rock, Paper, Scissors** challenge on [Frontend Mentor](https://www.frontendmentor.io/).  
The goal of this project is to practice **HTML, CSS, JavaScript**, especially layout, animations, state handling, and responsive design.

---

## 📸 Screenshot

![Desktop Preview](./design/desktop-preview.jpg)

---

## 🔗 Links

- Live Site URL:
- Frontend Mentor Solution:

---

## 🛠 Built with

- Semantic **HTML5**
- **CSS3**
  - Flexbox
  - CSS Grid
  - Custom animations (winner ring, pulse effect)
  - Responsive design (mobile-first)
- **Vanilla JavaScript**
  - DOM manipulation
  - Game logic
  - `localStorage` for score persistence

---

## ✨ Features

- Play Rock / Paper / Scissors against the house
- Animated winner highlight
- Persistent score using `localStorage`
- Responsive layout for:
  - Desktop
  - Mobile
- Rules modal

---

## 📚 What I learned

- How to manage UI states (step 1 → step 2 → result)
- How to structure CSS for scalability
- Handling animations with `::before` / `::after`
- Avoiding layout shift caused by animations
- Proper use of `localStorage`
- Responsive layout strategy instead of fixed positioning

---

## 🧠 Useful code snippets

```js
let score = Number(localStorage.getItem("score")) || 0;

function updateScore() {
  document.getElementById("score-value").textContent = score;
  localStorage.setItem("score", score);
}

## 🚀 Continued development

 Things I want to improve in the future:

- Cleaner state management

- Refactor CSS structure

- Add keyboard accessibility

- Improve animation performance

👤 Author

- Frontend Mentor –

- GitHub –
```
