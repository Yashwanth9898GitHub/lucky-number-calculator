(function () {
    'use strict';

    var MEANINGS = {
        1: 'Independence, leadership & new beginnings.',
        2: 'Balance, partnership & diplomacy.',
        3: 'Creativity, self-expression & joy.',
        4: 'Stability, discipline & hard work.',
        5: 'Freedom, adventure & change.',
        6: 'Harmony, responsibility & love.',
        7: 'Wisdom, intuition & spirituality.',
        8: 'Power, abundance & success.',
        9: 'Compassion, completion & humanitarianism.'
    };

    var HISTORY_KEY = 'luckyNumberHistory';
    var THEME_KEY = 'luckyNumberTheme';
    var MAX_HISTORY = 8;

    var el = {};
    var toastTimer = null;

    document.addEventListener('DOMContentLoaded', init);

    function init() {
        el = {
            form: document.getElementById('luckyNumberForm'),
            input: document.getElementById('numberInput'),
            charCount: document.getElementById('charCount'),
            clearInputBtn: document.getElementById('clearInputBtn'),
            resetBtn: document.getElementById('resetBtn'),
            errorMessage: document.getElementById('errorMessage'),
            resultCard: document.getElementById('resultCard'),
            resultNumber: document.getElementById('luckyNumberResult'),
            luckyMeaning: document.getElementById('luckyMeaning'),
            copyBtn: document.getElementById('copyBtn'),
            shareBtn: document.getElementById('shareBtn'),
            historyList: document.getElementById('historyList'),
            historySection: document.getElementById('historySection'),
            clearHistoryBtn: document.getElementById('clearHistoryBtn'),
            themeToggle: document.getElementById('themeToggle'),
            toast: document.getElementById('toast')
        };

        el.form.addEventListener('submit', onSubmit);
        el.input.addEventListener('input', onInputChange);
        el.clearInputBtn.addEventListener('click', clearInput);
        el.resetBtn.addEventListener('click', resetAll);
        el.copyBtn.addEventListener('click', copyResult);
        el.shareBtn.addEventListener('click', shareResult);
        el.clearHistoryBtn.addEventListener('click', clearHistory);
        el.themeToggle.addEventListener('click', toggleTheme);

        initTheme();
        renderHistory();
        updateCharCount();
    }

    function onSubmit(event) {
        event.preventDefault();
        calculateLuckyNumber();
    }

    function onInputChange() {
        el.input.value = el.input.value.replace(/\D/g, '').slice(0, 4);
        updateCharCount();
        hideError();
    }

    function updateCharCount() {
        el.charCount.textContent = el.input.value.length;
    }

    function clearInput() {
        el.input.value = '';
        updateCharCount();
        hideError();
        el.input.focus();
    }

    function resetAll() {
        clearInput();
        hideResult();
    }

    function calculateLuckyNumber() {
        var raw = el.input.value.trim();

        if (raw === '') {
            showError('Please enter a number.');
            hideResult();
            return;
        }

        if (raw.length !== 4) {
            showError('Please enter exactly 4 digits.');
            hideResult();
            return;
        }

        var number = parseInt(raw, 10);
        var result = number % 9 === 0 ? 9 : number % 9;

        showResult(result);
        saveToHistory(raw, result);
        hideError();
    }

    function showResult(result) {
        el.resultNumber.textContent = result;
        el.luckyMeaning.textContent = MEANINGS[result] || '';
        el.resultCard.classList.remove('show');
        void el.resultCard.offsetWidth; // restart the reveal animation
        el.resultCard.classList.add('show');
    }

    function hideResult() {
        el.resultCard.classList.remove('show');
    }

    function showError(message) {
        el.errorMessage.textContent = message;
        el.errorMessage.classList.add('show');
    }

    function hideError() {
        el.errorMessage.textContent = '';
        el.errorMessage.classList.remove('show');
    }

    function copyResult() {
        var number = el.resultNumber.textContent;
        if (!number) return;
        var text = 'My lucky number is ' + number + '! \uD83C\uDF40';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                showToast('Copied to clipboard!');
            }).catch(function () {
                showToast('Could not copy.');
            });
        } else {
            showToast('Copy not supported on this browser.');
        }
    }

    function shareResult() {
        var number = el.resultNumber.textContent;
        if (!number) return;
        var text = 'My lucky number is ' + number + '! \uD83C\uDF40';
        if (navigator.share) {
            navigator.share({ title: 'Lucky Number Calculator', text: text }).catch(function () {});
        } else {
            copyResult();
        }
    }

    function showToast(message) {
        el.toast.textContent = message;
        el.toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.toast.classList.remove('show');
        }, 2200);
    }

    function loadHistory() {
        try {
            return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveToHistory(raw, result) {
        var history = loadHistory().filter(function (item) { return item.input !== raw; });
        history.unshift({ input: raw, result: result });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
        renderHistory();
    }

    function renderHistory() {
        var history = loadHistory();
        el.historyList.innerHTML = '';
        el.historySection.classList.toggle('empty', history.length === 0);

        history.forEach(function (item) {
            var li = document.createElement('li');
            li.className = 'history-item';
            li.title = 'Click to reuse';

            var inputSpan = document.createElement('span');
            inputSpan.className = 'history-input';
            inputSpan.textContent = item.input;

            var arrow = document.createElement('span');
            arrow.className = 'history-arrow';
            arrow.textContent = '\u2192';

            var resultSpan = document.createElement('span');
            resultSpan.className = 'history-result';
            resultSpan.textContent = item.result;

            li.appendChild(inputSpan);
            li.appendChild(arrow);
            li.appendChild(resultSpan);

            li.addEventListener('click', function () {
                el.input.value = item.input;
                updateCharCount();
                calculateLuckyNumber();
            });

            el.historyList.appendChild(li);
        });
    }

    function clearHistory() {
        localStorage.removeItem(HISTORY_KEY);
        renderHistory();
    }

    function initTheme() {
        var saved = localStorage.getItem(THEME_KEY);
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(saved || (prefersDark ? 'dark' : 'light'));
    }

    function toggleTheme() {
        var current = document.documentElement.getAttribute('data-theme') || 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(THEME_KEY, next);
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        var icon = document.querySelector('.theme-icon');
        if (icon) icon.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    }
})();