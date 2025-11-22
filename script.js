// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Render Driver Cards
function renderDrivers() {
    const driversGrid = document.getElementById('driversGrid');
    driversGrid.innerHTML = '';

    drivers.forEach(driver => {
        const driverCard = document.createElement('div');
        driverCard.className = 'driver-card';
        driverCard.innerHTML = `
            <div class="driver-image">${driver.emoji}</div>
            <div class="driver-info">
                <div class="driver-number">${driver.number}</div>
                <div class="driver-name">${driver.name}</div>
                <div class="driver-team">${driver.team}</div>
                <div class="driver-stats">
                    <div class="stat">
                        <div class="stat-label">WINS</div>
                        <div class="stat-value">${driver.wins}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">PODIUMS</div>
                        <div class="stat-value">${driver.podiums}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">POINTS</div>
                        <div class="stat-value">${driver.points}</div>
                    </div>
                </div>
            </div>
        `;
        driversGrid.appendChild(driverCard);
    });
}

// Render Driver Standings
function renderDriverStandings() {
    const tbody = document.getElementById('driverStandingsBody');
    tbody.innerHTML = '';

    driverStandings.forEach(standing => {
        const row = document.createElement('tr');
        const initials = standing.driver.split(' ').map(n => n[0]).join('');
        row.innerHTML = `
            <td><strong>${standing.position}</strong></td>
            <td>
                <div class="driver-cell">
                    <div class="driver-avatar">${initials}</div>
                    <span>${standing.driver}</span>
                </div>
            </td>
            <td>${standing.constructor}</td>
            <td><span class="points">${standing.points}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Render Constructor Standings
function renderConstructorStandings() {
    const tbody = document.getElementById('constructorStandingsBody');
    tbody.innerHTML = '';

    constructorStandings.forEach(standing => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${standing.position}</strong></td>
            <td>${standing.constructor}</td>
            <td><span class="points">${standing.points}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Render Schedule
function renderSchedule(filteredSchedule = schedule) {
    const scheduleGrid = document.getElementById('scheduleGrid');
    scheduleGrid.innerHTML = '';

    if (filteredSchedule.length === 0) {
        scheduleGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #666;">No races found</p>';
        return;
    }

    filteredSchedule.forEach(race => {
        const scheduleCard = document.createElement('div');
        scheduleCard.className = 'schedule-card';
        const dateObj = new Date(race.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });

        scheduleCard.innerHTML = `
            <div class="schedule-header">
                <div class="schedule-round">Round ${race.round}</div>
                <div class="schedule-circuit">${race.circuit}</div>
                <div class="schedule-country">${race.country}</div>
            </div>
            <div class="schedule-body">
                <div class="schedule-detail">
                    <span class="detail-label">VENUE</span>
                    <span class="detail-value">${race.venue}</span>
                </div>
                <div class="schedule-detail">
                    <span class="detail-label">DATE</span>
                    <span class="detail-value">${formattedDate}</span>
                </div>
                <span class="schedule-status ${race.status === 'completed' ? 'status-completed' : 'status-upcoming'}">
                    ${race.status === 'completed' ? 'Completed' : 'Upcoming'}
                </span>
            </div>
        `;
        scheduleGrid.appendChild(scheduleCard);
    });
}

// Tab Switching for Standings
const tabButtons = document.querySelectorAll('.tab-btn');
const driverStandingsTable = document.getElementById('driverStandings');
const constructorStandingsTable = document.getElementById('constructorStandings');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        if (button.dataset.tab === 'driver-standings') {
            driverStandingsTable.style.display = 'table';
            constructorStandingsTable.style.display = 'none';
        } else {
            driverStandingsTable.style.display = 'none';
            constructorStandingsTable.style.display = 'table';
        }
    });
});

// Schedule Filter
const scheduleFilter = document.getElementById('scheduleFilter');
scheduleFilter.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = schedule.filter(race => 
        race.circuit.toLowerCase().includes(searchTerm) ||
        race.country.toLowerCase().includes(searchTerm) ||
        race.venue.toLowerCase().includes(searchTerm)
    );
    renderSchedule(filtered);
});

// Initialize All Content
document.addEventListener('DOMContentLoaded', () => {
    renderDrivers();
    renderDriverStandings();
    renderConstructorStandings();
    renderSchedule();
});
