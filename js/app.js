class AlgorithmVisualizer {
    constructor() {
        this.state = {
            currentAlgorithm: 'kmp',
            text: '',
            pattern: '',
            results: null,
            isAnimating: false,
            animationSpeed: 500,
            showStepByStep: false,
            executionCount: 0,
            performanceData: [],
            comparisonData: [],
            activeTab: 'comparison',
            visualizationStep: 0
        };

        this.initializeElements();
        this.initializeEventListeners();
        this.loadTestCases();
        this.updateAlgorithmInfo();
        this.updateCharCounts();
        this.updateYear();
        this.runPerformanceComparison();
    }

    initializeElements() {
        // Inputs
        this.textInput = document.getElementById('text-input');
        this.patternInput = document.getElementById('pattern-input');
        this.algorithmSelect = document.getElementById('algorithm-select');
        
        // Buttons
        this.runButton = document.getElementById('run-algorithm');
        this.clearButton = document.getElementById('clear-all');
        this.compareButton = document.getElementById('compare-all');
        
        // Results
        this.resultsSection = document.getElementById('results-section');
        this.resultMatches = document.getElementById('result-matches');
        this.resultComparisons = document.getElementById('result-comparisons');
        this.resultTime = document.getElementById('result-time');
        this.resultEfficiency = document.getElementById('result-efficiency');
        this.positionsContainer = document.getElementById('positions-container');
        
        // Stats
        this.executionCountElement = document.getElementById('execution-count');
        this.avgEfficiencyElement = document.getElementById('avg-efficiency');
        this.textLengthElement = document.getElementById('text-length');
        this.patternLengthElement = document.getElementById('pattern-length');
        
        // Tabs
        this.tabButtons = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        // Algorithm Info
        this.algorithmDescription = document.querySelector('.algorithm-description');
        this.timeComplexity = document.getElementById('time-complexity');
        this.spaceComplexity = document.getElementById('space-complexity');
        
        // Controls
        this.animationSpeed = document.getElementById('animation-speed');
        this.speedValue = document.getElementById('speed-value');
        this.stepByStep = document.getElementById('step-by-step');
        
        // Test buttons
        this.testButtons = document.querySelectorAll('.test-btn');
        
        // Visualization elements
        this.vizPlay = document.getElementById('viz-play');
        this.vizPause = document.getElementById('viz-pause');
        this.vizStep = document.getElementById('viz-step');
        this.vizReset = document.getElementById('viz-reset');
        
        // Export buttons
        this.exportButtons = document.querySelectorAll('.btn-export');
    }

    initializeEventListeners() {
        // Algorithm selection
        this.algorithmSelect.addEventListener('change', (e) => {
            this.state.currentAlgorithm = e.target.value;
            this.updateAlgorithmInfo();
        });

        // Text input
        this.textInput.addEventListener('input', (e) => {
            this.state.text = e.target.value;
            this.updateCharCounts();
        });

        // Pattern input
        this.patternInput.addEventListener('input', (e) => {
            this.state.pattern = e.target.value;
            this.updateCharCounts();
        });

        // Run algorithm
        this.runButton.addEventListener('click', () => this.runAlgorithm());

        // Clear all
        this.clearButton.addEventListener('click', () => this.clearAll());

        // Compare all algorithms
        this.compareButton.addEventListener('click', () => this.compareAllAlgorithms());

        // Tabs
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const tabId = e.target.dataset.tab;
                this.switchTab(tabId);
            });
        });

        // Animation speed
        this.animationSpeed.addEventListener('input', (e) => {
            this.state.animationSpeed = parseInt(e.target.value);
            this.speedValue.textContent = `${e.target.value}ms`;
        });

        // Step by step
        this.stepByStep.addEventListener('change', (e) => {
            this.state.showStepByStep = e.target.checked;
        });

        // Test buttons
        this.testButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const testType = e.target.closest('.test-btn').dataset.test;
                this.loadTestCase(testType);
            });
        });

        // Export buttons
        this.exportButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const format = e.target.closest('.btn-export').dataset.format;
                this.exportResults(format);
            });
        });

        // Visualization controls
        if (this.vizPlay) {
            this.vizPlay.addEventListener('click', () => this.startVisualization());
            this.vizPause.addEventListener('click', () => this.pauseVisualization());
            this.vizStep.addEventListener('click', () => this.nextStep());
            this.vizReset.addEventListener('click', () => this.resetVisualization());
        }
    }

    updateAlgorithmInfo() {
        const algo = ALGORITHMS[this.state.currentAlgorithm];
        if (!algo) return;

        this.algorithmDescription.textContent = algo.description;
        this.timeComplexity.textContent = algo.timeComplexity;
        this.spaceComplexity.textContent = algo.spaceComplexity;
    }

    updateCharCounts() {
        this.textLengthElement.textContent = this.state.text.length;
        this.patternLengthElement.textContent = this.state.pattern.length;
    }

    updateYear() {
        document.getElementById('current-year').textContent = new Date().getFullYear();
    }

    async runAlgorithm() {
        if (!this.state.text || !this.state.pattern) {
            this.showNotification('Por favor ingresa texto y patrón', 'error');
            return;
        }

        this.state.isAnimating = true;
        this.runButton.disabled = true;
        this.runButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ejecutando...';

        // Simulate algorithm execution with delay for animation
        await new Promise(resolve => setTimeout(resolve, 500));

        const results = simulateAlgorithm(
            this.state.currentAlgorithm,
            this.state.text,
            this.state.pattern
        );

        this.state.results = results;
        this.state.executionCount++;
        this.state.performanceData.push({
            algorithm: this.state.currentAlgorithm,
            timestamp: new Date().toISOString(),
            textLength: this.state.text.length,
            patternLength: this.state.pattern.length,
            executionTime: results.executionTime,
            comparisons: results.comparisons,
            efficiency: results.efficiency
        });

        this.displayResults(results);
        this.updateStatistics();
        this.showNotification('Algoritmo ejecutado exitosamente', 'success');

        this.state.isAnimating = false;
        this.runButton.disabled = false;
        this.runButton.innerHTML = '<i class="fas fa-play"></i> Ejecutar Algoritmo';
    }

    displayResults(results) {
        this.resultsSection.style.display = 'block';
        this.resultMatches.textContent = results.matchCount;
        this.resultComparisons.textContent = results.comparisons;
        this.resultTime.textContent = results.executionTime;
        this.resultEfficiency.textContent = `${results.efficiency}%`;

        if (results.matches.length > 0) {
            this.positionsContainer.innerHTML = results.matches
                .map(pos => `<span>${pos}</span>`)
                .join('');
        } else {
            this.positionsContainer.innerHTML = '<span class="no-matches">Sin coincidencias</span>';
        }
    }

    updateStatistics() {
        this.executionCountElement.textContent = this.state.executionCount;
        
        if (this.state.performanceData.length > 0) {
            const avgEfficiency = this.state.performanceData.reduce((sum, data) => {
                return sum + parseFloat(data.efficiency);
            }, 0) / this.state.performanceData.length;
            
            this.avgEfficiencyElement.textContent = `${avgEfficiency.toFixed(2)}%`;
        }
    }

    clearAll() {
        this.state.text = '';
        this.state.pattern = '';
        this.state.results = null;
        this.textInput.value = '';
        this.patternInput.value = '';
        this.resultsSection.style.display = 'none';
        this.updateCharCounts();
        this.showNotification('Todos los campos han sido limpiados', 'info');
    }

    async compareAllAlgorithms() {
        this.compareButton.disabled = true;
        this.compareButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Comparando...';

        const comparisonResults = [];
        const testText = this.state.text || 'Lorem ipsum dolor sit amet consectetur adipiscing elit';
        const testPattern = this.state.pattern || 'ipsum';

        for (const [key, algo] of Object.entries(ALGORITHMS)) {
            const startTime = performance.now();
            const result = simulateAlgorithm(key, testText, testPattern);
            const endTime = performance.now();

            comparisonResults.push({
                algorithm: algo.name,
                key: key,
                timeComplexity: algo.timeComplexity,
                spaceComplexity: algo.spaceComplexity,
                executionTime: (endTime - startTime).toFixed(4),
                comparisons: result.comparisons,
                matches: result.matches.length,
                color: this.getAlgorithmColor(key)
            });
        }

        this.state.comparisonData = comparisonResults;
        this.updateComparisonCharts();
        this.switchTab('performance');
        this.showNotification('Comparación completada', 'success');

        this.compareButton.disabled = false;
        this.compareButton.innerHTML = '<i class="fas fa-balance-scale"></i> Comparar Todos';
    }

    getAlgorithmColor(algoKey) {
        const colors = {
            kmp: '#3b82f6',
            boyerMoore: '#8b5cf6',
            rabinKarp: '#10b981',
            ahoCorasick: '#f59e0b',
            levenshtein: '#ef4444',
            hamming: '#06b6d4',
            ngramas: '#ec4899'
        };
        return colors[algoKey] || '#6b7280';
    }

    switchTab(tabId) {
        // Update active tab button
        this.tabButtons.forEach(button => {
            if (button.dataset.tab === tabId) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });

        // Show active tab content
        this.tabContents.forEach(content => {
            if (content.id === `${tabId}-tab`) {
                content.classList.add('active');
                content.classList.add('fade-in');
            } else {
                content.classList.remove('active');
                content.classList.remove('fade-in');
            }
        });

        this.state.activeTab = tabId;

        // Initialize tab-specific content
        switch(tabId) {
            case 'performance':
                this.initializePerformanceCharts();
                break;
            case 'visualization':
                this.initializeVisualization();
                break;
            case 'tests':
                this.loadTestCases();
                break;
        }
    }

    loadTestCase(testType) {
        const testCases = {
            simple: {
                text: 'ABCABCDABABCDABCDABDE',
                pattern: 'ABCDABD'
            },
            dna: {
                text: 'ATCGATCGATCGTAGCTAGCTAGCTAGCT',
                pattern: 'TAGC'
            },
            code: {
                text: 'function search(text, pattern) { return text.indexOf(pattern); }',
                pattern: 'pattern'
            },
            lorem: {
                text: 'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor',
                pattern: 'dolor'
            }
        };

        if (testCases[testType]) {
            this.state.text = testCases[testType].text;
            this.state.pattern = testCases[testType].pattern;
            this.textInput.value = this.state.text;
            this.patternInput.value = this.state.pattern;
            this.updateCharCounts();
            this.showNotification(`Caso de prueba "${testType}" cargado`, 'success');
            this.switchTab('comparison');
        }
    }

    loadTestCases() {
        const grid = document.getElementById('test-cases-grid');
        if (!grid) return;

        let html = '';
        TEST_CASES.forEach(testCase => {
            html += `
                <div class="test-case-card" data-test='${JSON.stringify(testCase)}'>
                    <div class="test-case-header">
                        <div class="test-case-name">${testCase.name}</div>
                        <div class="test-case-category">${testCase.category}</div>
                    </div>
                    <div class="test-case-description">${testCase.description}</div>
                    <div class="test-case-preview">
                        <strong>Texto:</strong> ${testCase.text.substring(0, 30)}...<br>
                        <strong>Patrón:</strong> ${testCase.pattern}
                    </div>
                </div>
            `;
        });

        grid.innerHTML = html;

        // Add event listeners to test case cards
        document.querySelectorAll('.test-case-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const testCase = JSON.parse(e.currentTarget.dataset.test);
                this.state.text = testCase.text;
                this.state.pattern = testCase.pattern;
                this.textInput.value = testCase.text;
                this.patternInput.value = testCase.pattern;
                this.updateCharCounts();
                this.switchTab('comparison');
                this.showNotification(`Caso "${testCase.name}" cargado`, 'success');
            });
        });
    }

    initializePerformanceCharts() {
        // Chart initialization will be handled by the performance.js module
        // This is a placeholder for chart setup
        setTimeout(() => {
            if (typeof window.updateCharts === 'function') {
                window.updateCharts(this.state.performanceData, this.state.comparisonData);
            }
        }, 100);
    }

    updateComparisonCharts() {
        if (typeof window.updateCharts === 'function') {
            window.updateCharts(this.state.performanceData, this.state.comparisonData);
        }
    }

    initializeVisualization() {
        // Initialize visualization elements
        const textChars = document.getElementById('text-chars');
        const patternChars = document.getElementById('pattern-chars');

        if (textChars && patternChars) {
            this.updateVisualization();
        }
    }

    updateVisualization() {
        const textChars = document.getElementById('text-chars');
        const patternChars = document.getElementById('pattern-chars');

        if (!textChars || !patternChars) return;

        // Clear existing content
        textChars.innerHTML = '';
        patternChars.innerHTML = '';

        // Add text characters
        for (let i = 0; i < this.state.text.length; i++) {
            const charBox = document.createElement('div');
            charBox.className = 'char-box';
            charBox.textContent = this.state.text[i];
            
            const index = document.createElement('div');
            index.className = 'char-index';
            index.textContent = i;
            
            charBox.appendChild(index);
            textChars.appendChild(charBox);
        }

        // Add pattern characters
        for (let i = 0; i < this.state.pattern.length; i++) {
            const charBox = document.createElement('div');
            charBox.className = 'char-box';
            charBox.textContent = this.state.pattern[i];
            
            const index = document.createElement('div');
            index.className = 'char-index';
            index.textContent = i;
            
            charBox.appendChild(index);
            patternChars.appendChild(charBox);
        }
    }

    startVisualization() {
        // Start visualization animation
        if (this.state.text && this.state.pattern) {
            this.showNotification('Visualización iniciada', 'info');
            // Visualization logic would go here
        }
    }

    pauseVisualization() {
        this.showNotification('Visualización pausada', 'info');
    }

    nextStep() {
        this.state.visualizationStep++;
        this.showNotification(`Paso ${this.state.visualizationStep}`, 'info');
    }

    resetVisualization() {
        this.state.visualizationStep = 0;
        this.showNotification('Visualización reiniciada', 'info');
    }

    exportResults(format) {
        if (!this.state.results) {
            this.showNotification('No hay resultados para exportar', 'error');
            return;
        }

        const algo = ALGORITHMS[this.state.currentAlgorithm];
        const data = {
            algorithm: algo.name,
            timestamp: new Date().toISOString(),
            text: this.state.text,
            pattern: this.state.pattern,
            results: this.state.results,
            complexity: {
                time: algo.timeComplexity,
                space: algo.spaceComplexity
            }
        };

        switch(format) {
            case 'pdf':
                exportToPDF(data);
                break;
            case 'csv':
                exportToCSV([data], 'resultado_algoritmo');
                break;
            case 'json':
                exportToJSON(data, 'resultado_algoritmo');
                break;
        }

        this.showNotification(`Resultados exportados como ${format.toUpperCase()}`, 'success');
    }

    async runPerformanceComparison() {
        const comparisonResults = [];
        
        for (const [key, algo] of Object.entries(ALGORITHMS)) {
            const testText = 'Lorem ipsum dolor sit amet consectetur adipiscing elit';
            const testPattern = 'ipsum';
            
            const startTime = performance.now();
            simulateAlgorithm(key, testText, testPattern, false, 0);
            const endTime = performance.now();
            
            comparisonResults.push({
                algorithm: algo.name,
                key: key,
                timeComplexity: algo.timeComplexity,
                spaceComplexity: algo.spaceComplexity,
                executionTime: (endTime - startTime).toFixed(4),
                color: this.getAlgorithmColor(key)
            });
        }
        
        this.state.comparisonData = comparisonResults;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;

        // Add to DOM
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => notification.classList.add('show'), 10);

        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);

        // Add notification styles if not already present
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 16px 24px;
                    background: rgba(15, 23, 42, 0.95);
                    border-left: 4px solid #3b82f6;
                    border-radius: 8px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    transform: translateX(400px);
                    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    z-index: 1000;
                    backdrop-filter: blur(10px);
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification.success {
                    border-color: #10b981;
                }
                .notification.error {
                    border-color: #ef4444;
                }
                .notification.info {
                    border-color: #3b82f6;
                }
                .notification i {
                    font-size: 1.2rem;
                }
                .notification.success i {
                    color: #10b981;
                }
                .notification.error i {
                    color: #ef4444;
                }
                .notification.info i {
                    color: #3b82f6;
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AlgorithmVisualizer();
});