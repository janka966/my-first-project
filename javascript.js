let entries = JSON.parse(localStorage.getItem('fitness_data')) || [];

// Initialize Chart
const ctx = document.getElementById('progressChart').getContext('2d');
let myChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: entries.map(e => e.name),
        datasets: [{
            label: 'Calories',
            data: entries.map(e => e.val),
            borderColor: '#2ecc71',
            backgroundColor: 'rgba(46, 204, 113, 0.2)',
            fill: true,
            tension: 0.4
        }]
    },
    options: { plugins: { legend: { labels: { color: '#fff' } } } }
});

document.getElementById('fitness-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('activity-name').value;
    const val = document.getElementById('calories').value;

    const newEntry = { id: Date.now(), name, val: parseInt(val) };
    entries.push(newEntry);
    sync();
    e.target.reset();
});

function removeEntry(id) {
    entries = entries.filter(e => e.id !== id);
    sync();
}

function sync() {
    localStorage.setItem('fitness_data', JSON.stringify(entries));
    render();
}

function render() {
    const list = document.getElementById('activity-list');
    list.innerHTML = '';
    entries.forEach(e => {
        const div = document.createElement('div');
        div.className = 'activity-card';
        div.innerHTML = `<div><strong>${e.name}</strong><br><small>${e.val} kcal</small></div>
                         <i class="fas fa-trash-alt" style="color:#ef4444; cursor:pointer" onclick="removeEntry(${e.id})"></i>`;
        list.appendChild(div);
    });
    myChart.data.labels = entries.map(e => e.name);
    myChart.data.datasets[0].data = entries.map(e => e.val);
    myChart.update();
}

render();