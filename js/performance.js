class PerformanceCharts {
    constructor() {
        this.charts = {};
        this.initCharts();
    }

    initCharts() {
        // Comparison Chart
        const comparisonCtx = document.getElementById('comparison-chart');
        if (comparisonCtx) {
            this.charts.comparison = new Chart(comparisonCtx, {
                type: 'bar',
                data: {
                    labels: [],
                    datasets: [{
                        label: 'Tiempo de Ejecución (ms)',
                        data: [],
                        backgroundColor: [],
                        borderColor: [],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                color: '#f8fafc'
                            }
                        },
                        title: {
                            display: true,
                            text: 'Comparación de Algoritmos',
                            color: '#f8fafc'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: 'rgba(148, 163, 184, 0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: 'rgba(148, 163, 184, 0.1)'
                            }
                        }
                    }
                }
            });
        }

        // Performance Chart
        const performanceCtx = document.getElementById('performance-chart');
        if (performanceCtx) {
            this.charts.performance = new Chart(performanceCtx, {
                type: 'line',
                data: {
                    labels: [],
                    datasets: [
                        {
                            label: 'Tiempo (ms)',
                            data: [],
                            borderColor: '#3b82f6',
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                            tension: 0.4,
                            fill: true
                        },
                        {
                            label: 'Eficiencia (%)',
                            data: [],
                            borderColor: '#10b981',
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            tension: 0.4,
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                color: '#f8fafc'
                            }
                        }
                    },
                    scales: {
                        y: {
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: 'rgba(148, 163, 184, 0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: 'rgba(148, 163, 184, 0.1)'
                            }
                        }
                    }
                }
            });
        }

        // Distribution Chart
        const distributionCtx = document.getElementById('distribution-chart');
        if (distributionCtx) {
            this.charts.distribution = new Chart(distributionCtx, {
                type: 'pie',
                data: {
                    labels: [],
                    datasets: [{
                        data: [],
                        backgroundColor: [
                            '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b',
                            '#ef4444', '#06b6d4', '#ec4899', '#84cc16'
                        ],
                        borderColor: '#0f172a',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                color: '#f8fafc',
                                padding: 20
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return `${context.label}: ${context.parsed}ms`;
                                }
                            }
                        }
                    }
                }
            });
        }

        // Initialize stats table
        this.initStatsTable();
    }

    updateCharts(performanceData, comparisonData) {
        this.updateComparisonChart(comparisonData);
        this.updatePerformanceChart(performanceData);
        this.updateDistributionChart(comparisonData);
        this.updateStatsTable(comparisonData);
    }

    updateComparisonChart(comparisonData) {
        if (!this.charts.comparison || !comparisonData) return;

        const labels = comparisonData.map(d => d.algorithm);
        const data = comparisonData.map(d => parseFloat(d.executionTime));
        const colors = comparisonData.map(d => d.color || '#6b7280');

        this.charts.comparison.data.labels = labels;
        this.charts.comparison.data.datasets[0].data = data;
        this.charts.comparison.data.datasets[0].backgroundColor = colors;
        this.charts.comparison.data.datasets[0].borderColor = colors.map(c => this.darkenColor(c, 0.2));
        
        this.charts.comparison.update();
    }

    updatePerformanceChart(performanceData) {
        if (!this.charts.performance || !performanceData) return;

        const labels = performanceData.map((d, i) => `Ejecución ${i + 1}`);
        const timeData = performanceData.map(d => parseFloat(d.executionTime));
        const efficiencyData = performanceData.map(d => parseFloat(d.efficiency));

        this.charts.performance.data.labels = labels;
        this.charts.performance.data.datasets[0].data = timeData;
        this.charts.performance.data.datasets[1].data = efficiencyData;
        
        this.charts.performance.update();
    }

    updateDistributionChart(comparisonData) {
        if (!this.charts.distribution || !comparisonData) return;

        const labels = comparisonData.map(d => d.algorithm);
        const data = comparisonData.map(d => parseFloat(d.executionTime));

        this.charts.distribution.data.labels = labels;
        this.charts.distribution.data.datasets[0].data = data;
        
        this.charts.distribution.update();
    }

    updateStatsTable(comparisonData) {
        const tableBody = document.getElementById('stats-body');
        if (!tableBody || !comparisonData) return;

        let html = '';
        comparisonData.forEach(algo => {
            html += `
                <tr>
                    <td><strong>${algo.algorithm}</strong></td>
                    <td><code>${algo.timeComplexity}</code></td>
                    <td><code>${algo.spaceComplexity}</code></td>
                    <td><code>${algo.bestCase}</code></td>
                    <td><code>${algo.worstCase}</code></td>
                </tr>
            `;
        });

        tableBody.innerHTML = html;
    }

    initStatsTable() {
        const tableBody = document.getElementById('stats-body');
        if (tableBody) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 40px;">
                        <i class="fas fa-chart-line" style="font-size: 2rem; color: #64748b; margin-bottom: 16px; display: block;"></i>
                        <p style="color: #64748b;">Ejecuta una comparación para ver las estadísticas</p>
                    </td>
                </tr>
            `;
        }
    }

    darkenColor(color, factor) {
        // Simple color darkening for borders
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        
        const darker = (c) => Math.max(0, Math.floor(c * (1 - factor)));
        
        return `rgb(${darker(r)}, ${darker(g)}, ${darker(b)})`;
    }
}

// Initialize charts when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.performanceCharts = new PerformanceCharts();
    window.updateCharts = (performanceData, comparisonData) => {
        if (window.performanceCharts) {
            window.performanceCharts.updateCharts(performanceData, comparisonData);
        }
    };
});