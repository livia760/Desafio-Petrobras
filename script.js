document.addEventListener("DOMContentLoaded", function () {
    const ctx = document.getElementById('grafico').getContext('2d');

    const azulEscuro = ctx.createLinearGradient(0, 0, 0, 400);
    azulEscuro.addColorStop(0, "#1e3c72");
    azulEscuro.addColorStop(1, "#0b1e2d");

    const azulClaro = ctx.createLinearGradient(0, 0, 0, 400);
    azulClaro.addColorStop(0, "#00c6ff");
    azulClaro.addColorStop(1, "#0072ff");

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [
                'Emissões de CO₂',
                'Custo Operacional',
                'Eficiência'
            ],
            datasets: [
                {
                    label: 'Modelo Atual',
                    data: [90, 85, 50],
                    backgroundColor: azulEscuro,
                    borderRadius: 10
                },
                {
                    label: 'Ciclo Total',
                    data: [20, 40, 90],
                    backgroundColor: azulClaro,
                    borderRadius: 10
                }
            ]
        },
        options: {
            responsive: true,
            animation: {
                duration: 1500,
                easing: 'easeOutQuart'
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Comparação de Desempenho',
                    color: '#000',
                    font: {
                        size: 18
                    }
                },
                legend: {
                    labels: {
                        color: "#000"
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.raw + '%';
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#000"
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#000"
                    }
                }
            }
        }
    });
});