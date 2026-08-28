// Time Zone Data
const timeZones = {
    'NYC': { name: 'New York (EST)', offset: -5, id: 'nyc' },
    'London': { name: 'London (GMT)', offset: 0, id: 'london' },
    'Paris': { name: 'Paris (CET)', offset: 1, id: 'paris' },
    'Dubai': { name: 'Dubai (GST)', offset: 4, id: 'dubai' },
    'Tokyo': { name: 'Tokyo (JST)', offset: 9, id: 'tokyo' },
    'Sydney': { name: 'Sydney (AEDT)', offset: 11, id: 'sydney' },
    'LA': { name: 'Los Angeles (PST)', offset: -8, id: 'la' },
    'Singapore': { name: 'Singapore (SGT)', offset: 8, id: 'singapore' },
    'Mumbai': { name: 'Mumbai (IST)', offset: 5.5, id: 'mumbai' },
    'SaoPaulo': { name: 'São Paulo (BRT)', offset: -3, id: 'sao-paulo' },
    'Toronto': { name: 'Toronto (EST)', offset: -5, id: 'toronto' },
    'Bangkok': { name: 'Bangkok (ICT)', offset: 7, id: 'bangkok' }
};

let customTimeZones = [];

// Initialize clocks
function initClocks() {
    updateAllClocks();
    setInterval(updateAllClocks, 1000);
}

// Update all clock displays
function updateAllClocks() {
    Object.keys(timeZones).forEach(key => {
        const tz = timeZones[key];
        updateClock(tz);
    });

    customTimeZones.forEach(tz => {
        updateClock(tz);
    });
}

// Update individual clock
function updateClock(tz) {
    const now = new Date();
    
    // Get UTC time in milliseconds
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    
    // Add timezone offset
    const tzTime = new Date(utcTime + tz.offset * 3600000);
    
    // Format time
    const hours = String(tzTime.getHours()).padStart(2, '0');
    const minutes = String(tzTime.getMinutes()).padStart(2, '0');
    const seconds = String(tzTime.getSeconds()).padStart(2, '0');
    
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    // Update DOM
    const clockElement = document.getElementById(`${tz.id}-clock`);
    if (clockElement) {
        clockElement.textContent = timeString;
    }
}

// Format UTC offset for display
function formatOffset(offset) {
    const sign = offset >= 0 ? '+' : '';
    const hours = Math.floor(Math.abs(offset));
    const minutes = (Math.abs(offset) % 1) * 60;
    
    return `UTC${sign}${hours}${minutes ? ':' + String(minutes).padStart(2, '0') : ''}`;
}

// Modal functionality
const addTimeZoneBtn = document.getElementById('add-timezone-btn');
const modal = document.getElementById('custom-timezone-modal');
const addBtn = document.getElementById('add-btn');
const cancelBtn = document.getElementById('cancel-btn');
const timezoneName = document.getElementById('timezone-name');
const timezoneOffset = document.getElementById('timezone-offset');

addTimeZoneBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    timezoneName.focus();
});

cancelBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    timezoneName.value = '';
    timezoneOffset.value = '';
});

addBtn.addEventListener('click', addCustomTimeZone);

// Add custom time zone
function addCustomTimeZone() {
    const name = timezoneName.value.trim();
    const offsetStr = timezoneOffset.value.trim();
    
    if (!name || !offsetStr) {
        alert('Please fill in all fields');
        return;
    }
    
    // Parse offset
    const offsetRegex = /^([+-])?(\d+)(?::(\d+))?$/;
    const match = offsetStr.match(offsetRegex);
    
    if (!match) {
        alert('Invalid offset format. Use format like +5:30 or -8');
        return;
    }
    
    const sign = match[1] === '-' ? -1 : 1;
    const hours = parseInt(match[2]);
    const minutes = match[3] ? parseInt(match[3]) : 0;
    const offset = sign * (hours + minutes / 60);
    
    // Create timezone object
    const customTz = {
        name: name,
        offset: offset,
        id: `custom-${Date.now()}`,
        isCustom: true
    };
    
    customTimeZones.push(customTz);
    
    // Add to DOM
    addClockCard(customTz);
    
    // Reset form
    timezoneName.value = '';
    timezoneOffset.value = '';
    modal.classList.add('hidden');
    
    // Update clock
    updateClock(customTz);
}

// Add clock card to DOM
function addClockCard(tz) {
    const clocksGrid = document.querySelector('.clocks-grid');
    
    const card = document.createElement('div');
    card.className = 'clock-card';
    card.id = `card-${tz.id}`;
    card.innerHTML = `
        <div class="timezone-name">${tz.name}</div>
        <div class="digital-clock" id="${tz.id}-clock">00:00:00</div>
        <div class="timezone-offset" id="${tz.id}-offset">${formatOffset(tz.offset)}</div>
        ${tz.isCustom ? `<button class="btn" style="margin-top: 15px; font-size: 0.8rem; padding: 8px 15px;" onclick="removeTimeZone('${tz.id}')">Remove</button>` : ''}
    `;
    
    clocksGrid.appendChild(card);
}

// Remove custom time zone
function removeTimeZone(id) {
    customTimeZones = customTimeZones.filter(tz => tz.id !== id);
    const card = document.getElementById(`card-${id}`);
    if (card) {
        card.remove();
    }
}

// Fullscreen mode
const fullscreenBtn = document.getElementById('fullscreen-btn');

fullscreenBtn.addEventListener('click', () => {
    const container = document.querySelector('.container');
    
    if (!container.classList.contains('fullscreen-mode')) {
        container.classList.add('fullscreen-mode');
        fullscreenBtn.textContent = 'Exit Fullscreen';
        document.body.style.overflow = 'hidden';
    } else {
        container.classList.remove('fullscreen-mode');
        fullscreenBtn.textContent = 'Fullscreen';
        document.body.style.overflow = 'auto';
    }
});

// Keyboard shortcut for escape fullscreen
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const container = document.querySelector('.container');
        if (container.classList.contains('fullscreen-mode')) {
            container.classList.remove('fullscreen-mode');
            document.getElementById('fullscreen-btn').textContent = 'Fullscreen';
            document.body.style.overflow = 'auto';
        }
    }
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initClocks);
