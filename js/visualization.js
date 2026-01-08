// js/visualization.js

class AlgorithmVisualization {
    constructor() {
        this.state = {
            isPlaying: false,
            currentStep: 0,
            totalSteps: 0,
            speed: 500,
            intervalId: null,
            visualizationData: [],
            algorithm: null,
            text: '',
            pattern: '',
            isInitialized: false
        };

        this.elements = {};
        this.initialize();
    }

    initialize() {
        this.cacheElements();
        this.bindEvents();
        this.setupCanvas();
        this.renderEmptyState();
    }

    cacheElements() {
        this.elements = {
            // Contenedores
            container: document.getElementById('visualization-tab'),
            textChars: document.getElementById('text-chars'),
            patternChars: document.getElementById('pattern-chars'),
            
            // Controles
            playBtn: document.getElementById('viz-play'),
            pauseBtn: document.getElementById('viz-pause'),
            stepBtn: document.getElementById('viz-step'),
            resetBtn: document.getElementById('viz-reset'),
            
            // Información
            stepInfo: document.getElementById('step-info'),
            stepNumber: document.getElementById('step-number'),
            stepComparisons: document.getElementById('step-comparisons'),
            stepState: document.getElementById('step-state'),
            
            // Tablas y estructuras
            tableContainer: document.createElement('div'),
            canvas: document.createElement('canvas'),
            
            // Estadísticas
            statsContainer: document.createElement('div')
        };

        // Crear elementos adicionales si no existen
        this.createAdditionalElements();
    }

    createAdditionalElements() {
        // Contenedor de tabla
        if (!this.elements.tableContainer.parentNode) {
            this.elements.tableContainer.className = 'viz-table-container';
            const vizContent = document.querySelector('.viz-content');
            if (vizContent) {
                vizContent.appendChild(this.elements.tableContainer);
            }
        }

        // Canvas para gráficos
        this.elements.canvas.width = 800;
        this.elements.canvas.height = 400;
        this.elements.canvas.className = 'viz-canvas';
        this.elements.tableContainer.appendChild(this.elements.canvas);

        // Contenedor de estadísticas
        this.elements.statsContainer.className = 'viz-stats';
        const vizInfo = document.querySelector('.viz-info');
        if (vizInfo) {
            vizInfo.appendChild(this.elements.statsContainer);
        }
    }

    bindEvents() {
        if (this.elements.playBtn) {
            this.elements.playBtn.addEventListener('click', () => this.play());
        }
        
        if (this.elements.pauseBtn) {
            this.elements.pauseBtn.addEventListener('click', () => this.pause());
        }
        
        if (this.elements.stepBtn) {
            this.elements.stepBtn.addEventListener('click', () => this.nextStep());
        }
        
        if (this.elements.resetBtn) {
            this.elements.resetBtn.addEventListener('click', () => this.reset());
        }

        // Actualizar velocidad
        const speedControl = document.getElementById('animation-speed');
        if (speedControl) {
            speedControl.addEventListener('input', (e) => {
                this.state.speed = parseInt(e.target.value);
                if (this.state.isPlaying) {
                    this.pause();
                    this.play();
                }
            });
        }
    }

    setupCanvas() {
        this.ctx = this.elements.canvas.getContext('2d');
        this.ctx.font = '14px monospace';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
    }

    async initializeVisualization(algorithm, text, pattern) {
        this.state.algorithm = algorithm;
        this.state.text = text;
        this.state.pattern = pattern;
        this.state.isInitialized = true;

        // Limpiar estado anterior
        this.state.visualizationData = [];
        this.state.currentStep = 0;
        this.state.totalSteps = 0;

        // Renderizar caracteres
        this.renderCharacters();

        // Generar datos de visualización según el algoritmo
        await this.generateVisualizationData();

        // Actualizar información
        this.updateStepInfo();

        // Renderizar paso actual
        this.renderStep(this.state.currentStep);
    }

    renderCharacters() {
        // Limpiar contenedores
        this.elements.textChars.innerHTML = '';
        this.elements.patternChars.innerHTML = '';

        // Renderizar texto
        for (let i = 0; i < this.state.text.length; i++) {
            const charBox = this.createCharBox(this.state.text[i], i, 'text');
            this.elements.textChars.appendChild(charBox);
        }

        // Renderizar patrón
        for (let i = 0; i < this.state.pattern.length; i++) {
            const charBox = this.createCharBox(this.state.pattern[i], i, 'pattern');
            this.elements.patternChars.appendChild(charBox);
        }
    }

    createCharBox(char, index, type) {
        const container = document.createElement('div');
        container.className = 'char-box';
        container.dataset.index = index;
        container.dataset.type = type;
        
        const charSpan = document.createElement('span');
        charSpan.className = 'char-value';
        charSpan.textContent = char;
        
        const indexSpan = document.createElement('span');
        indexSpan.className = 'char-index';
        indexSpan.textContent = index;
        
        container.appendChild(charSpan);
        container.appendChild(indexSpan);
        
        return container;
    }

    async generateVisualizationData() {
        const algorithm = this.state.algorithm;
        const text = this.state.text;
        const pattern = this.state.pattern;

        switch (algorithm) {
            case 'kmp':
                this.generateKMPVisualization(text, pattern);
                break;
            case 'boyerMoore':
                this.generateBoyerMooreVisualization(text, pattern);
                break;
            case 'rabinKarp':
                this.generateRabinKarpVisualization(text, pattern);
                break;
            case 'levenshtein':
                this.generateLevenshteinVisualization(text, pattern);
                break;
            default:
                this.generateBruteForceVisualization(text, pattern);
        }

        this.state.totalSteps = this.state.visualizationData.length;
    }

    generateBruteForceVisualization(text, pattern) {
        const n = text.length;
        const m = pattern.length;
        let step = 0;

        // Paso 0: Inicialización
        this.state.visualizationData.push({
            step: step++,
            type: 'info',
            message: 'Inicializando búsqueda por fuerza bruta',
            activeTextIndex: -1,
            activePatternIndex: -1,
            comparisons: 0,
            state: 'initializing'
        });

        for (let i = 0; i <= n - m; i++) {
            // Mostrar posición actual en texto
            this.state.visualizationData.push({
                step: step++,
                type: 'position',
                message: `Posicionando patrón en índice ${i} del texto`,
                textStartIndex: i,
                textEndIndex: i + m - 1,
                comparisons: i * m,
                state: 'positioning'
            });

            let j;
            for (j = 0; j < m; j++) {
                // Mostrar comparación
                this.state.visualizationData.push({
                    step: step++,
                    type: 'comparison',
                    message: `Comparando texto[${i + j}]='${text[i + j]}' con patrón[${j}]='${pattern[j]}'`,
                    textIndex: i + j,
                    patternIndex: j,
                    comparisonResult: text[i + j] === pattern[j],
                    comparisons: (i * m) + j + 1,
                    state: 'comparing'
                });

                if (text[i + j] !== pattern[j]) {
                    // Mostrar no coincidencia
                    this.state.visualizationData.push({
                        step: step++,
                        type: 'mismatch',
                        message: `No coincide en posición ${j}. Moviendo patrón a siguiente posición.`,
                        textIndex: i + j,
                        patternIndex: j,
                        comparisons: (i * m) + j + 1,
                        state: 'mismatch'
                    });
                    break;
                }
            }

            if (j === m) {
                // Mostrar coincidencia encontrada
                this.state.visualizationData.push({
                    step: step++,
                    type: 'match',
                    message: `¡Coincidencia encontrada en posición ${i}!`,
                    matchPosition: i,
                    comparisons: (i * m) + m,
                    state: 'match'
                });
            }
        }

        // Paso final
        this.state.visualizationData.push({
            step: step,
            type: 'complete',
            message: 'Búsqueda completada',
            comparisons: n * m,
            state: 'complete'
        });
    }

    generateKMPVisualization(text, pattern) {
        let step = 0;
        const n = text.length;
        const m = pattern.length;

        // Paso 0: Inicialización
        this.state.visualizationData.push({
            step: step++,
            type: 'info',
            message: 'Inicializando algoritmo KMP',
            state: 'initializing'
        });

        // Paso 1: Preprocesamiento - Calcular tabla LPS
        this.state.visualizationData.push({
            step: step++,
            type: 'preprocess',
            message: 'Calculando tabla de prefijos LPS (Longest Proper Prefix)',
            state: 'preprocessing',
            lpsTable: this.calculateLPSTable(pattern)
        });

        const lps = this.calculateLPSTable(pattern);
        
        // Paso 2: Mostrar tabla LPS
        this.state.visualizationData.push({
            step: step++,
            type: 'table',
            message: 'Tabla LPS calculada:',
            state: 'table_display',
            data: lps.map((val, idx) => ({ index: idx, value: val, character: pattern[idx] }))
        });

        // Paso 3: Inicializar índices
        let i = 0, j = 0;
        this.state.visualizationData.push({
            step: step++,
            type: 'init',
            message: `Inicializando índices: i=${i} (texto), j=${j} (patrón)`,
            textIndex: i,
            patternIndex: j,
            state: 'initializing_indices'
        });

        while (i < n) {
            // Mostrar comparación actual
            const comparing = i < n && j < m;
            this.state.visualizationData.push({
                step: step++,
                type: 'comparison',
                message: comparing ? 
                    `Comparando texto[${i}]='${text[i]}' con patrón[${j}]='${pattern[j]}'` :
                    `Finalizando en posición i=${i}`,
                textIndex: i,
                patternIndex: j,
                comparisonResult: comparing ? text[i] === pattern[j] : false,
                state: comparing ? 'comparing' : 'ending'
            });

            if (comparing && text[i] === pattern[j]) {
                // Coincidencia
                this.state.visualizationData.push({
                    step: step++,
                    type: 'match_step',
                    message: `Coincidencia en posición ${i}. Avanzando ambos índices.`,
                    textIndex: i,
                    patternIndex: j,
                    state: 'match_step',
                    action: 'increment_both'
                });
                i++;
                j++;
            } else if (comparing) {
                // No coincide
                this.state.visualizationData.push({
                    step: step++,
                    type: 'mismatch',
                    message: `No coincide. Usando tabla LPS para encontrar nuevo j.`,
                    textIndex: i,
                    patternIndex: j,
                    state: 'mismatch'
                });

                if (j !== 0) {
                    this.state.visualizationData.push({
                        step: step++,
                        type: 'lps_use',
                        message: `j=${j} > 0, usando LPS[${j-1}]=${lps[j-1]} como nuevo j`,
                        patternIndex: j,
                        lpsValue: lps[j-1],
                        state: 'using_lps'
                    });
                    j = lps[j - 1];
                } else {
                    this.state.visualizationData.push({
                        step: step++,
                        type: 'increment_i',
                        message: `j=0, incrementando i a ${i+1}`,
                        textIndex: i,
                        state: 'increment_i'
                    });
                    i++;
                }
            }

            // Verificar si encontramos patrón completo
            if (j === m) {
                this.state.visualizationData.push({
                    step: step++,
                    type: 'pattern_found',
                    message: `¡Patrón encontrado en posición ${i - j}!`,
                    matchPosition: i - j,
                    state: 'pattern_found'
                });
                
                this.state.visualizationData.push({
                    step: step++,
                    type: 'lps_reset',
                    message: `Reiniciando j usando LPS[${j-1}]=${lps[j-1]}`,
                    patternIndex: j,
                    lpsValue: lps[j-1],
                    state: 'reset_j'
                });
                j = lps[j - 1];
            }
        }

        // Paso final
        this.state.visualizationData.push({
            step: step,
            type: 'complete',
            message: 'Búsqueda KMP completada',
            state: 'complete'
        });
    }

    calculateLPSTable(pattern) {
        const m = pattern.length;
        const lps = new Array(m).fill(0);
        let len = 0;
        let i = 1;

        while (i < m) {
            if (pattern[i] === pattern[len]) {
                len++;
                lps[i] = len;
                i++;
            } else {
                if (len !== 0) {
                    len = lps[len - 1];
                } else {
                    lps[i] = 0;
                    i++;
                }
            }
        }
        return lps;
    }

    generateBoyerMooreVisualization(text, pattern) {
        let step = 0;
        const n = text.length;
        const m = pattern.length;

        // Paso 0: Inicialización
        this.state.visualizationData.push({
            step: step++,
            type: 'info',
            message: 'Inicializando algoritmo Boyer-Moore',
            state: 'initializing'
        });

        // Paso 1: Preprocesamiento - Bad Character Table
        this.state.visualizationData.push({
            step: step++,
            type: 'preprocess',
            message: 'Calculando tabla de mal carácter (Bad Character)',
            state: 'preprocessing_bad_char'
        });

        const badCharTable = this.calculateBadCharTable(pattern);
        
        // Paso 2: Mostrar tabla Bad Character
        this.state.visualizationData.push({
            step: step++,
            type: 'table',
            message: 'Tabla Bad Character:',
            state: 'table_display',
            data: Object.entries(badCharTable).map(([char, index]) => ({ character: char, value: index }))
        });

        // Paso 3: Preprocesamiento - Good Suffix Table (simplificado)
        this.state.visualizationData.push({
            step: step++,
            type: 'preprocess',
            message: 'Calculando tabla de buen sufijo (Good Suffix)',
            state: 'preprocessing_good_suffix'
        });

        // Algoritmo principal
        let s = 0;
        while (s <= n - m) {
            // Mostrar posición actual
            this.state.visualizationData.push({
                step: step++,
                type: 'position',
                message: `Alineando patrón en posición s=${s}`,
                textStartIndex: s,
                textEndIndex: s + m - 1,
                state: 'positioning'
            });

            let j = m - 1;
            
            // Mostrar comparación de derecha a izquierda
            while (j >= 0 && pattern[j] === text[s + j]) {
                this.state.visualizationData.push({
                    step: step++,
                    type: 'comparison',
                    message: `Comparando de derecha a izquierda: texto[${s + j}]='${text[s + j]}' == patrón[${j}]='${pattern[j]}'`,
                    textIndex: s + j,
                    patternIndex: j,
                    comparisonResult: true,
                    direction: 'right_to_left',
                    state: 'comparing_rtl'
                });
                j--;
            }

            if (j < 0) {
                // Patrón encontrado
                this.state.visualizationData.push({
                    step: step++,
                    type: 'match',
                    message: `¡Patrón encontrado en posición ${s}!`,
                    matchPosition: s,
                    state: 'match'
                });

                // Calcular siguiente posición
                const shift = s + m < n ? m - (badCharTable[text[s + m]] || -1) : 1;
                this.state.visualizationData.push({
                    step: step++,
                    type: 'shift',
                    message: `Desplazando patrón ${shift} posiciones usando Bad Character`,
                    shiftAmount: shift,
                    state: 'shifting'
                });
                s += shift;
            } else {
                // No coincide - calcular desplazamiento
                const badCharShift = Math.max(1, j - (badCharTable[text[s + j]] || -1));
                this.state.visualizationData.push({
                    step: step++,
                    type: 'mismatch',
                    message: `No coincide en posición ${j}. Carácter '${text[s + j]}' no está en patrón en esa posición.`,
                    textIndex: s + j,
                    patternIndex: j,
                    state: 'mismatch'
                });

                this.state.visualizationData.push({
                    step: step++,
                    type: 'shift',
                    message: `Desplazando ${badCharShift} posiciones usando regla de Bad Character`,
                    shiftAmount: badCharShift,
                    state: 'shifting'
                });
                s += badCharShift;
            }
        }

        // Paso final
        this.state.visualizationData.push({
            step: step,
            type: 'complete',
            message: 'Búsqueda Boyer-Moore completada',
            state: 'complete'
        });
    }

    calculateBadCharTable(pattern) {
        const table = {};
        const m = pattern.length;
        
        for (let i = 0; i < m - 1; i++) {
            table[pattern[i]] = i;
        }
        
        return table;
    }

    generateRabinKarpVisualization(text, pattern) {
        let step = 0;
        const n = text.length;
        const m = pattern.length;
        const d = 256; // Tamaño del alfabeto
        const q = 101; // Número primo

        // Paso 0: Inicialización
        this.state.visualizationData.push({
            step: step++,
            type: 'info',
            message: 'Inicializando algoritmo Rabin-Karp',
            state: 'initializing'
        });

        // Paso 1: Calcular hash del patrón
        let h = 1;
        for (let i = 0; i < m - 1; i++) {
            h = (h * d) % q;
        }

        let p = 0; // hash del patrón
        let t = 0; // hash de la ventana de texto

        for (let i = 0; i < m; i++) {
            p = (d * p + pattern.charCodeAt(i)) % q;
            t = (d * t + text.charCodeAt(i)) % q;
        }

        this.state.visualizationData.push({
            step: step++,
            type: 'hash',
            message: `Hash del patrón: ${p}, Hash de primera ventana: ${t}`,
            patternHash: p,
            textHash: t,
            state: 'hash_calculation'
        });

        // Paso 2: Búsqueda principal
        for (let i = 0; i <= n - m; i++) {
            // Mostrar posición actual
            this.state.visualizationData.push({
                step: step++,
                type: 'position',
                message: `Ventana en posición ${i} (texto[${i}:${i + m}])`,
                textStartIndex: i,
                textEndIndex: i + m - 1,
                state: 'positioning'
            });

            // Comparar hashes
            this.state.visualizationData.push({
                step: step++,
                type: 'hash_comparison',
                message: `Comparando hashes: patrón=${p}, ventana=${t}`,
                patternHash: p,
                textHash: t,
                hashMatch: p === t,
                state: 'hash_comparison'
            });

            if (p === t) {
                // Hashes coinciden - verificar caracteres
                this.state.visualizationData.push({
                    step: step++,
                    type: 'hash_match',
                    message: 'Hashes coinciden. Verificando caracteres uno por uno...',
                    state: 'hash_match'
                });

                let j;
                for (j = 0; j < m; j++) {
                    this.state.visualizationData.push({
                        step: step++,
                        type: 'comparison',
                        message: `Verificando: texto[${i + j}]='${text[i + j]}' vs patrón[${j}]='${pattern[j]}'`,
                        textIndex: i + j,
                        patternIndex: j,
                        comparisonResult: text[i + j] === pattern[j],
                        state: 'character_verification'
                    });

                    if (text[i + j] !== pattern[j]) {
                        break;
                    }
                }

                if (j === m) {
                    // Coincidencia completa
                    this.state.visualizationData.push({
                        step: step++,
                        type: 'match',
                        message: `¡Coincidencia encontrada en posición ${i}!`,
                        matchPosition: i,
                        state: 'match'
                    });
                } else {
                    // Colisión de hash
                    this.state.visualizationData.push({
                        step: step++,
                        type: 'hash_collision',
                        message: 'Colisión de hash - hashes iguales pero texto diferente',
                        state: 'hash_collision'
                    });
                }
            }

            // Calcular hash para siguiente ventana (rolling hash)
            if (i < n - m) {
                const oldHash = t;
                t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
                if (t < 0) t = (t + q);
                
                this.state.visualizationData.push({
                    step: step++,
                    type: 'rolling_hash',
                    message: `Calculando nuevo hash para ventana ${i + 1}: ${t}`,
                    oldHash: oldHash,
                    newHash: t,
                    state: 'rolling_hash'
                });
            }
        }

        // Paso final
        this.state.visualizationData.push({
            step: step,
            type: 'complete',
            message: 'Búsqueda Rabin-Karp completada',
            state: 'complete'
        });
    }

    generateLevenshteinVisualization(text, pattern) {
        let step = 0;
        const n = text.length;
        const m = pattern.length;

        // Paso 0: Inicialización
        this.state.visualizationData.push({
            step: step++,
            type: 'info',
            message: 'Inicializando cálculo de distancia de Levenshtein',
            state: 'initializing'
        });

        // Crear matriz
        const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));
        
        // Paso 1: Inicializar primera fila y columna
        this.state.visualizationData.push({
            step: step++,
            type: 'matrix_init',
            message: 'Inicializando matriz (m+1) x (n+1)',
            matrix: this.cloneMatrix(dp),
            state: 'matrix_initialization'
        });

        for (let i = 0; i <= m; i++) {
            dp[i][0] = i;
        }
        for (let j = 0; j <= n; j++) {
            dp[0][j] = j;
        }

        this.state.visualizationData.push({
            step: step++,
            type: 'matrix_fill',
            message: 'Primera fila y columna inicializadas',
            matrix: this.cloneMatrix(dp),
            state: 'initial_fill'
        });

        // Paso 2: Llenar matriz
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                // Mostrar posición actual
                this.state.visualizationData.push({
                    step: step++,
                    type: 'matrix_position',
                    message: `Procesando posición (${i}, ${j})`,
                    row: i,
                    col: j,
                    matrix: this.cloneMatrix(dp),
                    state: 'processing_cell'
                });

                const cost = pattern[i - 1] === text[j - 1] ? 0 : 1;
                
                this.state.visualizationData.push({
                    step: step++,
                    type: 'cost_calculation',
                    message: `Costo: patrón[${i-1}]='${pattern[i-1]}' vs texto[${j-1}]='${text[j-1]}' → ${cost === 0 ? 'igual (0)' : 'diferente (1)'}`,
                    cost: cost,
                    state: 'cost_calc'
                });

                const deletion = dp[i - 1][j] + 1;
                const insertion = dp[i][j - 1] + 1;
                const substitution = dp[i - 1][j - 1] + cost;

                this.state.visualizationData.push({
                    step: step++,
                    type: 'operations',
                    message: `Operaciones: eliminación=${deletion}, inserción=${insertion}, sustitución=${substitution}`,
                    deletion: deletion,
                    insertion: insertion,
                    substitution: substitution,
                    state: 'operations'
                });

                dp[i][j] = Math.min(deletion, insertion, substitution);

                this.state.visualizationData.push({
                    step: step++,
                    type: 'matrix_update',
                    message: `Matriz[${i}][${j}] = ${dp[i][j]} (mínimo de operaciones)`,
                    matrix: this.cloneMatrix(dp),
                    state: 'matrix_update'
                });
            }
        }

        // Paso 3: Resultado
        this.state.visualizationData.push({
            step: step++,
            type: 'result',
            message: `Distancia de Levenshtein: ${dp[m][n]}`,
            distance: dp[m][n],
            matrix: this.cloneMatrix(dp),
            state: 'result'
        });

        // Paso 4: Reconstruir operaciones (opcional)
        this.state.visualizationData.push({
            step: step++,
            type: 'reconstruction',
            message: 'Reconstruyendo operaciones óptimas...',
            state: 'reconstruction'
        });

        // Paso final
        this.state.visualizationData.push({
            step: step,
            type: 'complete',
            message: 'Cálculo de distancia completado',
            state: 'complete'
        });
    }

    cloneMatrix(matrix) {
        return matrix.map(row => [...row]);
    }

    play() {
        if (!this.state.isInitialized || this.state.currentStep >= this.state.totalSteps) {
            return;
        }

        this.state.isPlaying = true;
        this.elements.playBtn.disabled = true;
        this.elements.pauseBtn.disabled = false;
        this.elements.stepBtn.disabled = true;

        this.state.intervalId = setInterval(() => {
            if (this.state.currentStep >= this.state.totalSteps - 1) {
                this.pause();
                return;
            }
            this.nextStep();
        }, this.state.speed);
    }

    pause() {
        this.state.isPlaying = false;
        if (this.state.intervalId) {
            clearInterval(this.state.intervalId);
            this.state.intervalId = null;
        }
        
        this.elements.playBtn.disabled = false;
        this.elements.pauseBtn.disabled = true;
        this.elements.stepBtn.disabled = false;
    }

    nextStep() {
        if (!this.state.isInitialized || this.state.currentStep >= this.state.totalSteps - 1) {
            return;
        }

        this.state.currentStep++;
        this.renderStep(this.state.currentStep);
        this.updateStepInfo();

        if (this.state.currentStep >= this.state.totalSteps - 1) {
            this.pause();
        }
    }

    previousStep() {
        if (this.state.currentStep > 0) {
            this.state.currentStep--;
            this.renderStep(this.state.currentStep);
            this.updateStepInfo();
        }
    }

    reset() {
        this.pause();
        this.state.currentStep = 0;
        this.renderStep(0);
        this.updateStepInfo();
        this.clearHighlights();
    }

    renderStep(stepIndex) {
        if (!this.state.visualizationData[stepIndex]) {
            return;
        }

        const step = this.state.visualizationData[stepIndex];
        
        // Limpiar highlights anteriores
        this.clearHighlights();

        // Aplicar highlights según el tipo de paso
        switch (step.type) {
            case 'comparison':
            case 'match_step':
                this.highlightComparison(step.textIndex, step.patternIndex, step.comparisonResult);
                break;
            
            case 'position':
                this.highlightTextRange(step.textStartIndex, step.textEndIndex);
                break;
            
            case 'match':
            case 'pattern_found':
                this.highlightMatch(step.matchPosition);
                break;
            
            case 'matrix_position':
                this.renderMatrix(step.matrix, step.row, step.col);
                break;
        }

        // Actualizar información del paso
        this.updateStepDisplay(step);
    }

    highlightComparison(textIndex, patternIndex, isMatch) {
        const textChar = this.getCharElement('text', textIndex);
        const patternChar = this.getCharElement('pattern', patternIndex);

        if (textChar) {
            textChar.classList.add(isMatch ? 'char-match' : 'char-mismatch');
            textChar.classList.add('char-active');
        }

        if (patternChar) {
            patternChar.classList.add(isMatch ? 'char-match' : 'char-mismatch');
            patternChar.classList.add('char-active');
        }
    }

    highlightTextRange(startIndex, endIndex) {
        for (let i = startIndex; i <= endIndex; i++) {
            const charElement = this.getCharElement('text', i);
            if (charElement) {
                charElement.classList.add('char-range');
            }
        }
    }

    highlightMatch(position) {
        const m = this.state.pattern.length;
        for (let i = 0; i < m; i++) {
            const charElement = this.getCharElement('text', position + i);
            if (charElement) {
                charElement.classList.add('char-match-found');
            }
        }
    }

    getCharElement(type, index) {
        const selector = `.char-box[data-type="${type}"][data-index="${index}"]`;
        return document.querySelector(selector);
    }

    clearHighlights() {
        const charElements = document.querySelectorAll('.char-box');
        charElements.forEach(el => {
            el.classList.remove(
                'char-active',
                'char-match',
                'char-mismatch',
                'char-range',
                'char-match-found'
            );
        });
    }

    renderMatrix(matrix, highlightRow = -1, highlightCol = -1) {
        if (!this.ctx) return;

        const canvas = this.elements.canvas;
        const ctx = this.ctx;
        const cellSize = 40;
        const padding = 20;
        const startX = 50;
        const startY = 50;

        // Limpiar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const rows = matrix.length;
        const cols = matrix[0].length;

        // Dibujar matriz
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                const x = startX + j * cellSize;
                const y = startY + i * cellSize;

                // Fondo de celda
                ctx.fillStyle = i === highlightRow && j === highlightCol ? 
                    'rgba(59, 130, 246, 0.3)' : 
                    i === 0 || j === 0 ? 
                        'rgba(148, 163, 184, 0.2)' : 
                        'rgba(30, 41, 59, 0.8)';
                
                ctx.fillRect(x, y, cellSize, cellSize);

                // Borde
                ctx.strokeStyle = '#475569';
                ctx.strokeRect(x, y, cellSize, cellSize);

                // Texto
                ctx.fillStyle = i === highlightRow && j === highlightCol ? 
                    '#3b82f6' : '#f8fafc';
                ctx.fillText(matrix[i][j], x + cellSize/2, y + cellSize/2);

                // Etiquetas de fila/columna
                if (i === 0 && j > 0) {
                    // Encabezados de columna (texto)
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillText(this.state.text[j-1] || '', x + cellSize/2, y - 5);
                }
                if (j === 0 && i > 0) {
                    // Encabezados de fila (patrón)
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillText(this.state.pattern[i-1] || '', x - 15, y + cellSize/2);
                }
            }
        }

        // Leyenda
        ctx.fillStyle = '#f8fafc';
        ctx.fillText('Matriz de Distancia de Levenshtein', canvas.width/2, 20);
        
        if (highlightRow >= 0 && highlightCol >= 0) {
            ctx.fillStyle = '#3b82f6';
            ctx.fillText(`Celda actual: [${highlightRow}, ${highlightCol}] = ${matrix[highlightRow][highlightCol]}`, 
                canvas.width/2, canvas.height - 20);
        }
    }

    updateStepDisplay(step) {
        if (this.elements.stepInfo) {
            this.elements.stepInfo.textContent = step.message;
        }
        
        if (this.elements.stepNumber) {
            this.elements.stepNumber.textContent = step.step + 1;
        }
        
        if (this.elements.stepComparisons) {
            this.elements.stepComparisons.textContent = step.comparisons || 0;
        }
        
        if (this.elements.stepState) {
            this.elements.stepState.textContent = step.state || 'processing';
        }

        // Actualizar estadísticas
        this.updateStats(step);
    }

    updateStats(step) {
        const statsHTML = `
            <div class="stat-item">
                <span class="stat-label">Tipo:</span>
                <span class="stat-value">${step.type}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Paso:</span>
                <span class="stat-value">${step.step + 1}/${this.state.totalSteps}</span>
            </div>
            ${step.comparisons ? `
            <div class="stat-item">
                <span class="stat-label">Comparaciones:</span>
                <span class="stat-value">${step.comparisons}</span>
            </div>
            ` : ''}
        `;

        this.elements.statsContainer.innerHTML = statsHTML;
    }

    updateStepInfo() {
        // Actualizar información general
        if (this.state.totalSteps > 0) {
            const progress = ((this.state.currentStep + 1) / this.state.totalSteps * 100).toFixed(1);
            document.querySelector('.viz-progress')?.remove();
            
            const progressBar = document.createElement('div');
            progressBar.className = 'viz-progress';
            progressBar.innerHTML = `
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <div class="progress-text">${progress}% completado</div>
            `;
            
            const vizInfo = document.querySelector('.viz-info');
            if (vizInfo) {
                vizInfo.appendChild(progressBar);
            }
        }
    }

    renderEmptyState() {
        const emptyHTML = `
            <div class="viz-empty">
                <i class="fas fa-play-circle"></i>
                <h3>Visualización de Algoritmos</h3>
                <p>Ejecuta un algoritmo desde la pestaña "Comparación" para ver la visualización paso a paso</p>
                <div class="empty-features">
                    <div class="feature">
                        <i class="fas fa-footsteps"></i>
                        <span>Paso a paso</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>Control de velocidad</span>
                    </div>
                    <div class="feature">
                        <i class="fas fa-eye"></i>
                        <span>Visualización en tiempo real</span>
                    </div>
                </div>
            </div>
        `;

        const vizContent = document.querySelector('.viz-content');
        if (vizContent && !document.querySelector('.viz-empty')) {
            vizContent.innerHTML += emptyHTML;
        }
    }

    destroy() {
        this.pause();
        this.state = {
            isPlaying: false,
            currentStep: 0,
            totalSteps: 0,
            speed: 500,
            intervalId: null,
            visualizationData: [],
            algorithm: null,
            text: '',
            pattern: '',
            isInitialized: false
        };
        
        this.clearHighlights();
        if (this.elements.tableContainer) {
            this.elements.tableContainer.innerHTML = '';
        }
    }
}

// Inicializar visualización global
let visualization = null;

function initializeVisualization() {
    visualization = new AlgorithmVisualization();
    
    // Exponer métodos globales
    window.startVisualization = (algorithm, text, pattern) => {
        visualization.initializeVisualization(algorithm, text, pattern);
    };
    
    window.getVisualization = () => visualization;
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeVisualization);
} else {
    initializeVisualization();
}

// Estilos CSS para la visualización (inyectados dinámicamente)
const vizStyles = `
.char-box {
    width: 40px;
    height: 40px;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 2px;
    background: rgba(30, 41, 59, 0.8);
    border: 2px solid rgba(59, 130, 246, 0.3);
    border-radius: 6px;
    font-family: monospace;
    font-weight: bold;
    position: relative;
    transition: all 0.3s ease;
}

.char-value {
    font-size: 1.2rem;
    color: #f8fafc;
}

.char-index {
    position: absolute;
    bottom: -18px;
    font-size: 0.7rem;
    color: #94a3b8;
}

.char-active {
    transform: scale(1.1);
    z-index: 10;
}

.char-match {
    background: linear-gradient(135deg, #10b981, #059669) !important;
    border-color: #10b981 !important;
    box-shadow: 0 0 15px rgba(16, 185, 129, 0.5);
}

.char-mismatch {
    background: linear-gradient(135deg, #ef4444, #dc2626) !important;
    border-color: #ef4444 !important;
    box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
}

.char-range {
    background: rgba(59, 130, 246, 0.3) !important;
    border-color: #3b82f6 !important;
}

.char-match-found {
    background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
    border-color: #8b5cf6 !important;
    animation: pulse 1s infinite;
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
}

.viz-table-container {
    margin-top: 20px;
    padding: 20px;
    background: rgba(15, 23, 42, 0.8);
    border-radius: var(--radius);
    border: 1px solid rgba(59, 130, 246, 0.2);
}

.viz-canvas {
    width: 100%;
    height: 400px;
    background: rgba(30, 41, 59, 0.9);
    border-radius: var(--radius-sm);
    border: 1px solid rgba(59, 130, 246, 0.3);
}

.viz-stats {
    margin-top: 20px;
    padding: 15px;
    background: rgba(30, 41, 59, 0.6);
    border-radius: var(--radius-sm);
}

.stat-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid rgba(148, 163, 184, 0.1);
}

.stat-item:last-child {
    border-bottom: none;
}

.stat-label {
    color: #94a3b8;
    font-size: 0.9rem;
}

.stat-value {
    color: #f8fafc;
    font-weight: bold;
    font-family: monospace;
}

.viz-progress {
    margin-top: 20px;
}

.progress-bar {
    width: 100%;
    height: 6px;
    background: rgba(30, 41, 59, 0.6);
    border-radius: 3px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #3b82f6, #8b5cf6);
    border-radius: 3px;
    transition: width 0.3s ease;
}

.progress-text {
    text-align: center;
    color: #94a3b8;
    font-size: 0.9rem;
    margin-top: 8px;
}

.viz-empty {
    text-align: center;
    padding: 40px;
    color: #64748b;
}

.viz-empty i {
    font-size: 4rem;
    margin-bottom: 20px;
    color: #3b82f6;
    opacity: 0.5;
}

.viz-empty h3 {
    color: #f8fafc;
    margin-bottom: 10px;
}

.empty-features {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 30px;
    flex-wrap: wrap;
}

.feature {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.feature i {
    font-size: 1.5rem;
    color: #3b82f6;
}

.characters-container {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    padding: 15px;
    background: rgba(15, 23, 42, 0.8);
    border-radius: var(--radius-sm);
    min-height: 80px;
    align-items: center;
}

.viz-label {
    color: #3b82f6;
    font-weight: bold;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.viz-controls {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    flex-wrap: wrap;
}

.viz-btn {
    padding: 10px 20px;
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: var(--radius-sm);
    color: #f8fafc;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
}

.viz-btn:hover:not(:disabled) {
    background: #3b82f6;
    transform: translateY(-2px);
}

.viz-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.step-info {
    background: rgba(15, 23, 42, 0.9);
    padding: 15px;
    border-radius: var(--radius-sm);
    margin-bottom: 15px;
    border-left: 4px solid #3b82f6;
    font-style: italic;
}

.step-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
}
`;

// Inyectar estilos
const styleElement = document.createElement('style');
styleElement.textContent = vizStyles;
document.head.appendChild(styleElement);