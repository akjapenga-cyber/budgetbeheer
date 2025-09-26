let inkomen = {};
let vaste = {};
let reservering = {};
let chart = null;

function formatEuro(num) {
    return "€ " + num.toFixed(2);
}

function addPost(type) {
    const name = prompt("Naam van de post:");
    const value = parseFloat(prompt("Bedrag:"));
    if (!name || isNaN(value)) return;
    if (type === 'inkomen') inkomen[name] = value;
    if (type === 'vaste') vaste[name] = value;
    if (type === 'reservering') reservering[name] = value;
    updateBudget();
}

function sumObject(obj) {
    return Object.values(obj).reduce((a,b) => a+b, 0);
}

function updateChart() {
    const totaalInkomen = sumObject(inkomen);
    const totaalVaste = sumObject(vaste);
    const totaalReservering = sumObject(reservering);
    const leefgeld = totaalInkomen - totaalVaste - totaalReservering;

    const data = {
        labels: ['Vaste lasten','Reserveringen','Leefgeld'],
        datasets: [{
            label: 'Bedrag',
            data: [totaalVaste, totaalReservering, leefgeld],
            backgroundColor: ['#f44336','#2196F3','#FF9800']
        }]
    };

    if(chart) chart.destroy();
    const ctx = document.getElementById('budgetChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'pie',
        data: data,
        options: { responsive:true }
    });
}

function updateBudget() {
    document.getElementById('inkomenContainer').innerHTML = Object.entries(inkomen).map(([k,v]) => `<p>${k}: ${formatEuro(v)}</p>`).join('');
    document.getElementById('vasteContainer').innerHTML = Object.entries(vaste).map(([k,v]) => `<p>${k}: ${formatEuro(v)}</p>`).join('');
    document.getElementById('reserveringContainer').innerHTML = Object.entries(reservering).map(([k,v]) => `<p>${k}: ${formatEuro(v)}</p>`).join('');

    const leefgeld = sumObject(inkomen) - sumObject(vaste) - sumObject(reservering);
    document.getElementById('leefgeld').textContent = formatEuro(leefgeld);

    updateChart();
}

// Start met voorbeeldgegevens
inkomen = { "Salaris": 2000, "Uitkering": 0 };
vaste = { "Huur": 700, "Zorgverzekering": 100 };
reservering = { "Sparen": 200 };
updateBudget();
