// Модальное окно регистрации
const modal = document.getElementById('regModal');
const loginBtn = document.querySelector('.btn-login');
const closeBtn = document.getElementById('modalClose');
const form = document.getElementById('regForm');

// Открыть окно по кнопке «Регистрация»
if (loginBtn) {
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('open');
    });
}

// Закрыть по крестику, тёмному фону и клавише Esc
closeBtn.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('open');
});

// Обработка формы
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();

    const user = { name, email };
    localStorage.setItem('sportafisha_user', JSON.stringify(user));

    modal.classList.remove('open');
    showGreeting(name);
});

// Приветствие после входа
function showGreeting(name) {
    if (loginBtn) loginBtn.textContent = `Привет, ${name}!`;
}

// Если пользователь уже «входил» раньше — сразу здороваемся
const saved = localStorage.getItem('sportafisha_user');
if (saved) {
    showGreeting(JSON.parse(saved).name);
}

// Рабочие фильтры карточек
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.textContent.trim();
        cards.forEach(card => {
            const category = card.querySelector('.card-header').textContent.trim();
            if (filter === 'Все направления' || category === filter) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Форма «Создать событие»
const eventForm = document.getElementById('eventForm');
if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const events = JSON.parse(localStorage.getItem('sportafisha_events') || '[]');
        events.push({
            title: document.getElementById('evTitle').value.trim(),
            type: document.getElementById('evType').value,
            place: document.getElementById('evPlace').value.trim(),
            date: document.getElementById('evDate').value,
            desc: document.getElementById('evDesc').value.trim()
        });
        localStorage.setItem('sportafisha_events', JSON.stringify(events));
        eventForm.reset();
        alert('Спасибо! Событие отправлено — скоро появится в афише.');
    });
}
// Фильтр афиши по дням
const dateChips = document.querySelectorAll('.date-chip');
const afishaCards = document.querySelectorAll('.cards-grid .card:not(.past)');

dateChips.forEach(chip => {
    chip.addEventListener('click', () => {
        dateChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        const day = chip.dataset.day;
        afishaCards.forEach(card => {
            if (day === 'all' || card.dataset.day === day) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
