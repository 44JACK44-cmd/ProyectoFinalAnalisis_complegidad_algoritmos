const ALGORITHMS = {
    kmp: {
        name: 'Knuth-Morris-Pratt (KMP)',
        description: 'Algoritmo eficiente que utiliza una tabla de prefijos para evitar retrocesos innecesarios',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(m)',
        bestCase: 'O(n)',
        worstCase: 'O(n + m)',
        applications: ['Búsqueda de patrones en procesadores de texto', 'Análisis de ADN', 'Detección de plagio'],
        advantages: ['No retrocede en el texto', 'Muy eficiente para patrones con repeticiones', 'Tiempo lineal garantizado'],
        disadvantages: ['Requiere preprocesamiento del patrón', 'Usa espacio adicional para la tabla']
    },
    boyerMoore: {
        name: 'Boyer-Moore',
        description: 'Uno de los algoritmos más rápidos en la práctica, busca de derecha a izquierda',
        timeComplexity: 'O(n/m) mejor caso, O(nm) peor caso',
        spaceComplexity: 'O(m + σ)',
        bestCase: 'O(n/m)',
        worstCase: 'O(nm)',
        applications: ['Editores de texto (grep, vim)', 'Búsqueda en bases de datos', 'Antivirus'],
        advantages: ['Muy rápido en casos promedio', 'Salta grandes secciones del texto', 'Excelente para alfabetos grandes'],
        disadvantages: ['Puede ser lento en peor caso', 'Preprocesamiento más complejo', 'Requiere más memoria']
    },
    rabinKarp: {
        name: 'Rabin-Karp',
        description: 'Usa hashing para encontrar patrones, excelente para búsqueda múltiple',
        timeComplexity: 'O(n + m) promedio, O(nm) peor caso',
        spaceComplexity: 'O(1)',
        bestCase: 'O(n + m)',
        worstCase: 'O(nm)',
        applications: ['Detección de plagio', 'Búsqueda de múltiples patrones', 'Comparación de archivos'],
        advantages: ['Eficiente para múltiples patrones', 'Simple de implementar', 'Bueno para búsqueda aproximada'],
        disadvantages: ['Colisiones de hash pueden afectar rendimiento', 'Requiere buena función hash', 'Peor caso puede ser lento']
    },
    ahoCorasick: {
        name: 'Aho-Corasick',
        description: 'Máquina de estados finitos para búsqueda simultánea de múltiples patrones',
        timeComplexity: 'O(n + m + z)',
        spaceComplexity: 'O(m)',
        bestCase: 'O(n + m + z)',
        worstCase: 'O(n + m + z)',
        applications: ['Sistemas de detección de intrusos', 'Filtrado de contenido', 'Análisis de logs'],
        advantages: ['Encuentra todos los patrones en una sola pasada', 'Tiempo lineal', 'Ideal para diccionarios grandes'],
        disadvantages: ['Estructura de datos compleja', 'Mayor uso de memoria', 'Preprocesamiento costoso']
    },
    levenshtein: {
        name: 'Distancia de Levenshtein',
        description: 'Mide la diferencia entre dos cadenas contando inserciones, eliminaciones y sustituciones',
        timeComplexity: 'O(nm)',
        spaceComplexity: 'O(nm)',
        bestCase: 'O(nm)',
        worstCase: 'O(nm)',
        applications: ['Corrección ortográfica', 'Reconocimiento de voz', 'Bioinformática'],
        advantages: ['Mide similitud exacta', 'Versátil para muchas aplicaciones', 'Bien estudiado'],
        disadvantages: ['Complejidad cuadrática', 'Alto uso de memoria', 'Lento para textos largos']
    },
    hamming: {
        name: 'Distancia de Hamming',
        description: 'Cuenta las posiciones donde dos cadenas de igual longitud difieren',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        bestCase: 'O(n)',
        worstCase: 'O(n)',
        applications: ['Detección de errores', 'Códigos de corrección', 'Comparación de hashes'],
        advantages: ['Muy rápido', 'Simple de implementar', 'Bajo uso de memoria'],
        disadvantages: ['Solo para cadenas de igual longitud', 'No considera inserciones/eliminaciones', 'Uso limitado']
    },
    ngramas: {
        name: 'N-gramas',
        description: 'Divide el texto en secuencias de N caracteres consecutivos para análisis',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        bestCase: 'O(n)',
        worstCase: 'O(n)',
        applications: ['Procesamiento de lenguaje natural', 'Análisis de similitur', 'Autocompletado'],
        advantages: ['Captura contexto local', 'Robusto ante errores', 'Útil para ML'],
        disadvantages: ['Genera muchos tokens', 'Necesita ajuste de N', 'Puede perder contexto global']
    }
};

function simulateAlgorithm(algorithm, text, pattern, showSteps = false, speed = 500) {
    const startTime = performance.now();
    let comparisons = 0;
    const matches = [];
    
    switch(algorithm) {
        case 'kmp':
            comparisons = kmpSearch(text, pattern, matches);
            break;
        case 'boyerMoore':
            comparisons = boyerMooreSearch(text, pattern, matches);
            break;
        case 'rabinKarp':
            comparisons = rabinKarpSearch(text, pattern, matches);
            break;
        default:
            comparisons = bruteForceSearch(text, pattern, matches);
    }
    
    const endTime = performance.now();
    const executionTime = (endTime - startTime).toFixed(4);
    const efficiency = text.length > 0 ? ((text.length / comparisons) * 100).toFixed(2) : '0.00';
    
    return {
        matches,
        comparisons,
        executionTime,
        matchCount: matches.length,
        efficiency
    };
}

function bruteForceSearch(text, pattern, matches) {
    let comparisons = 0;
    const n = text.length;
    const m = pattern.length;
    
    for (let i = 0; i <= n - m; i++) {
        let j;
        for (j = 0; j < m; j++) {
            comparisons++;
            if (text[i + j] !== pattern[j]) break;
        }
        if (j === m) {
            matches.push(i);
        }
    }
    
    return comparisons;
}

function kmpSearch(text, pattern, matches) {
    let comparisons = 0;
    const n = text.length;
    const m = pattern.length;
    
    // Compute LPS array
    const lps = computeLPSArray(pattern);
    
    let i = 0; // index for text
    let j = 0; // index for pattern
    
    while (i < n) {
        comparisons++;
        if (pattern[j] === text[i]) {
            i++;
            j++;
        }
        
        if (j === m) {
            matches.push(i - j);
            j = lps[j - 1];
        } else if (i < n && pattern[j] !== text[i]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    return comparisons;
}

function computeLPSArray(pattern) {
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

function boyerMooreSearch(text, pattern, matches) {
    let comparisons = 0;
    const n = text.length;
    const m = pattern.length;
    
    if (m === 0) return comparisons;
    
    // Bad Character Heuristic
    const badChar = preprocessBadChar(pattern);
    
    let s = 0;
    while (s <= n - m) {
        let j = m - 1;
        
        while (j >= 0 && pattern[j] === text[s + j]) {
            comparisons++;
            j--;
        }
        
        comparisons++;
        
        if (j < 0) {
            matches.push(s);
            s += (s + m < n) ? m - (badChar[text[s + m]] || -1) : 1;
        } else {
            s += Math.max(1, j - (badChar[text[s + j]] || -1));
        }
    }
    
    return comparisons;
}

function preprocessBadChar(pattern) {
    const badChar = {};
    const m = pattern.length;
    
    for (let i = 0; i < m - 1; i++) {
        badChar[pattern[i]] = i;
    }
    
    return badChar;
}

function rabinKarpSearch(text, pattern, matches) {
    let comparisons = 0;
    const n = text.length;
    const m = pattern.length;
    const d = 256; // Number of characters in input alphabet
    const q = 101; // A prime number
    
    if (m > n) return comparisons;
    
    // Calculate hash value for pattern and first window of text
    let h = 1;
    for (let i = 0; i < m - 1; i++) {
        h = (h * d) % q;
    }
    
    let p = 0; // hash value for pattern
    let t = 0; // hash value for text
    
    for (let i = 0; i < m; i++) {
        p = (d * p + pattern.charCodeAt(i)) % q;
        t = (d * t + text.charCodeAt(i)) % q;
    }
    
    // Slide the pattern over text one by one
    for (let i = 0; i <= n - m; i++) {
        comparisons++;
        
        // Check the hash values
        if (p === t) {
            // Check for characters one by one
            let j;
            for (j = 0; j < m; j++) {
                comparisons++;
                if (text[i + j] !== pattern[j]) break;
            }
            
            if (j === m) {
                matches.push(i);
            }
        }
        
        // Calculate hash value for next window of text
        if (i < n - m) {
            t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
            
            // We might get negative value of t, converting it to positive
            if (t < 0) t = (t + q);
        }
    }
    
    return comparisons;
}

// Export functions to global scope
window.ALGORITHMS = ALGORITHMS;
window.simulateAlgorithm = simulateAlgorithm;