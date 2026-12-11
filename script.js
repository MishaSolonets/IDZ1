"use strict";

const WORDS = [
  { word: "БРАУЗЕР", hint: "Програма для перегляду веб-сторінок" },
  { word: "АЛГОРИТМ", hint: "Послідовність кроків для розв'язання задачі" },
  { word: "МАСИВ", hint: "Впорядкований список елементів" },
  { word: "ФУНКЦІЯ", hint: "Іменований блок коду для повторного виклику" },
  { word: "ЗМІННА", hint: "Іменована область пам'яті для даних" },
  { word: "СЕРВЕР", hint: "Комп'ютер, який обробляє запити клієнтів" },
  { word: "МЕРЕЖА", hint: "Сукупність з'єднаних між собою комп'ютерів" },
  { word: "ПРОТОКОЛ", hint: "Набір правил передачі даних у мережі" },
  { word: "СТОРІНКА", hint: "Окремий HTML-файл на сайті" },
  { word: "КЛАВІАТУРА", hint: "Пристрій для введення тексту" }
];
const ALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ";
const MAX_ATTEMPTS = 6;

const wordEl = document.getElementById("word");
const hintEl = document.getElementById("hint");
const attemptsEl = document.getElementById("attempts");
const wrongEl = document.getElementById("wrong");
const messageEl = document.getElementById("message");
const guessForm = document.getElementById("guessForm");
const letterInput = document.getElementById("letterInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const gallowsImg = document.getElementById("gallowsImg");

// Старт гри
const selectedItem = WORDS[Math.floor(Math.random() * WORDS.length)];
const secretWord = selectedItem.word;
const guessedLetters = [];
const wrongLetters = [];
let isGameOver = false;

hintEl.textContent = selectedItem.hint;
wordEl.textContent = "_ ".repeat(secretWord.length).trim();

// Нова гра — перезавантаження сторінки
restartBtn.addEventListener("click", function () {
  location.reload();
});

// Перевірка введеної літери
guessForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (isGameOver) {
    return;
  }

  const letter = letterInput.value.trim().toUpperCase();
  letterInput.value = "";

  if (!letter || !ALPHABET.includes(letter)) {
    messageEl.textContent = "Введіть одну українську літеру.";
    return;
  }

  if (guessedLetters.includes(letter) || wrongLetters.includes(letter)) {
    messageEl.textContent = "Цю літеру ви вже вводили.";
    return;
  }

  if (secretWord.includes(letter)) {
    guessedLetters.push(letter);
    messageEl.textContent = "Є така літера!";
  } else {
    wrongLetters.push(letter);
    gallowsImg.src = "images/Hangman-" + wrongLetters.length + ".png";
    messageEl.textContent = "Такої літери немає.";
  }

  // Оновлення слова та лічильників
  let displayWord = "";
  let allGuessed = true;
  for (let i = 0; i < secretWord.length; i++) {
    if (guessedLetters.includes(secretWord[i])) {
      displayWord += secretWord[i] + " ";
    } else {
      displayWord += "_ ";
      allGuessed = false;
    }
  }
  wordEl.textContent = displayWord.trim();
  attemptsEl.textContent = MAX_ATTEMPTS - wrongLetters.length;
  wrongEl.textContent = wrongLetters.length > 0 ? wrongLetters.join(", ") : "—";

  // Перевірка кінця гри
  if (allGuessed) {
    isGameOver = true;
    messageEl.textContent = "Перемога! Ви відгадали слово.";
    letterInput.disabled = true;
    guessBtn.disabled = true;
  } else if (wrongLetters.length >= MAX_ATTEMPTS) {
    isGameOver = true;
    wordEl.textContent = secretWord.split("").join(" ");
    messageEl.textContent = "Спроби закінчились. Слово: " + secretWord;
    letterInput.disabled = true;
    guessBtn.disabled = true;
  }
});