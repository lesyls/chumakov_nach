const API = 'http://127.0.0.1:8000/api';

function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = `message ${type}`;
    setTimeout(() => msg.className = 'message', 3000);
}


const loginForm = document.getElementById("loginForm");
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch('http://127.0.0.1:8000/api/token/', {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({username, password})
        });

        if (response.ok) {
            const data = await response.json();
            const token = data.access;
            localStorage.setItem("token", token);

            alert("Вход выполнен!");

            document.getElementById('authBlock').style.display = 'none';
            document.getElementById('mainBlock').style.display = 'block';

            loadGenres();

            document.getElementById('moviesList').innerHTML;
        } else {
            alert("Ошибка: неверный логин или пароль");
        }
    } catch (error) {
        alert("Не удалось связаться с сервером");
    }
});

function logout() {
    localStorage.removeItem('token');
    document.getElementById('authBlock').style.display = 'block';
    document.getElementById('mainBlock').style.display = 'none';
}

async function loadGenres() {
    const res = await fetch(`${API}/genres/`, {
        headers: {'Authorization': 'Bearer ' + localStorage.getItem('token')}
    });
    const genres = await res.json();
    const select = document.getElementById('genre');
    select.innerHTML = '<option value="">Выберите жанр</option>';
    genres.forEach(g => {
        select.innerHTML += `<option value="${g.id}">${g.name}</option>`;
    });
}

async function loadMovies(search = '') {
    let url = `${API}/movies/`;
    if (search) url += `?search=${search}`;

    const res = await fetch(url, {
        headers: {'Authorization': 'Bearer ' + localStorage.getItem('token')}
    });
    const data = await res.json();
    const movies = data.results || data;

    const list = document.getElementById('moviesList');
    if (movies.length === 0) {
        list.innerHTML = '<p>Нет фильмов</p>';
        return;
    }

    list.innerHTML = movies.map(m => {
        return `
            <div class="movie-card">
                <h3>${m.title}</h3>
                <p>Рейтинг: ${m.rating}/10</p>
                <p>Жанр: ${m.genre_name}</p>
                <p>${m.description || ''}</p>
                <p><small>${new Date(m.created_at).toLocaleDateString()}</small></p>
                <button class="delete-btn" onclick="deleteMovie(${m.id})">Удалить</button>
            </div>
        `;
    }).join('');
}

let searchTimer;
function searchMovies() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        loadMovies(document.getElementById('search').value);
    }, 500);
}

async function addMovie() {
    const data = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        rating: parseInt(document.getElementById('rating').value),
        genre: parseInt(document.getElementById('genre').value)
    };

    if (!data.title || !data.rating || !data.genre) {
        showMessage('Заполните все поля', 'error');
        return;
    }

    const res = await fetch(`${API}/movies/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(data)
    });
    if (res.ok) {
        showMessage('Фильм добавлен', 'success');
        document.getElementById('title').value = '';
        document.getElementById('description').value = '';
        document.getElementById('rating').value = '';
        document.getElementById('genre').value = '';
        document.getElementById('moviesList').innerHTML = '<p>Фильм добавлен</p>';
    } else {
        showMessage('Ошибка добавления', 'error');
    }
}

async function deleteMovie(id) {
    if (!confirm('Удалить фильм?')) return;

    const res = await fetch(`${API}/movies/${id}/`, {
        method: 'DELETE',
        headers: {'Authorization': 'Bearer ' + localStorage.getItem('token')}
    });

    if (res.ok) {
        showMessage('Фильм удален', 'success');
        document.getElementById('moviesList').innerHTML = '<p>Фильм добавлен</p>';
    }
}


if (localStorage.getItem('token')) {
    document.getElementById('authBlock').style.display = 'none';
    document.getElementById('mainBlock').style.display = 'block';
    loadGenres();
    document.getElementById('moviesList').innerHTML = '<p>Нажмите "Загрузить мой список"</p>';
}
