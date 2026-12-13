/**
 * BetterSantoTomas Heritage & Civic Quiz
 * Verified facts from PSA 2024 POPCEN, COMELEC May 12, 2025, BLGF, and Municipal Records.
 */
(function () {
  'use strict';

  const QUESTIONS = [
    {
      q: 'When was the Municipality of Santo Tomas, Pangasinan officially founded?',
      options: ['February 10, 1908', 'March 4, 1748', 'July 4, 1946', 'June 12, 1898'],
      answer: 0,
      fact: 'Santo Tomas, Pangasinan was officially founded on February 10, 1908.'
    },
    {
      q: 'How many official barangays make up the Municipality of Santo Tomas?',
      options: ['10 barangays', '15 barangays', '21 barangays', '25 barangays'],
      answer: 0,
      fact: 'Santo Tomas has 10 official barangays (2 Poblacion and 8 rural barangays) under PSGC 0105540000.'
    },
    {
      q: 'Which annual cultural and agricultural festival is Santo Tomas celebrated for?',
      options: ['Corn Festival', 'Bangus Festival', 'Mango-Bamboo Festival', 'Puto Festival'],
      answer: 0,
      fact: 'Santo Tomas celebrates its agricultural heritage through the annual Corn Festival and Patronal Fiesta of St. Thomas Aquinas.'
    },
    {
      q: 'What is the official ZIP code of Santo Tomas, Pangasinan?',
      options: ['2426', '2426', '2428', '2400'],
      answer: 0,
      fact: 'Santo Tomas, Pangasinan uses PHLPost ZIP code 2426 and NTC area code +63 (075).'
    },
    {
      q: 'Which is the largest barangay in Santo Tomas by population (PSA 2024 POPCEN)?',
      options: ['Barangay San Antonio', 'Barangay Poblacion East', 'Barangay Salvacion', 'Barangay La Luna'],
      answer: 0,
      fact: 'Barangay San Antonio is the largest barangay in Santo Tomas with 4,365 residents across 1,207 households (PSA 2024 POPCEN).'
    },
    {
      q: 'What is Santo Tomas’s current municipal income classification (DOF / BLGF)?',
      options: ['4th Class', '1st Class', '2nd Class', '6th Class'],
      answer: 0,
      fact: 'Santo Tomas is a 4th-class municipality (reclassified from 5th class) with ₱104.12M in CY 2024 BLGF revenue.'
    }
  ];

  function initQuiz() {
    const root = document.getElementById('quiz-app') || document.getElementById('heritage-quiz');
    if (!root) return;
    let idx = 0;
    let score = 0;

    function render() {
      if (idx >= QUESTIONS.length) {
        root.innerHTML =
          '<div class="quiz-result"><h3>Quiz Complete!</h3>' +
          '<p>You scored <strong>' + score + ' / ' + QUESTIONS.length + '</strong> on the Santo Tomas Civic &amp; Heritage Quiz.</p>' +
          '<button type="button" class="btn btn-primary" id="quiz-restart">Play Again</button></div>';
        const btn = document.getElementById('quiz-restart');
        if (btn) btn.addEventListener('click', function () { idx = 0; score = 0; render(); });
        return;
      }
      const item = QUESTIONS[idx];
      root.innerHTML =
        '<div class="quiz-card">' +
        '<p class="quiz-progress">Question ' + (idx + 1) + ' of ' + QUESTIONS.length + '</p>' +
        '<h3>' + item.q + '</h3>' +
        '<div class="quiz-options">' +
        item.options.map((opt, i) => '<button type="button" class="btn btn-outline quiz-opt" data-idx="' + i + '">' + opt + '</button>').join('') +
        '</div><p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p></div>';
      root.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pick = Number(btn.dataset.idx);
          const fb = document.getElementById('quiz-feedback');
          if (pick === item.answer) {
            score++;
            fb.textContent = 'Correct! ' + item.fact;
          } else {
            fb.textContent = 'Good try! ' + item.fact;
          }
          root.querySelectorAll('.quiz-opt').forEach((b) => (b.disabled = true));
          setTimeout(() => { idx++; render(); }, 1600);
        });
      });
    }
    render();
  }

  document.addEventListener('DOMContentLoaded', initQuiz);
})();
