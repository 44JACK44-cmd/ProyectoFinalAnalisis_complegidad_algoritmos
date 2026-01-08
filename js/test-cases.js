const TEST_CASES = [
    {
        name: 'Ejemplo Simple',
        text: 'ABCABCDABABCDABCDABDE',
        pattern: 'ABCDABD',
        description: 'Patrón con solapamiento típico para demostrar KMP',
        category: 'basic',
        expectedMatches: 2
    },
    {
        name: 'Secuencia ADN',
        text: 'ATCGATCGATCGTAGCTAGCTAGCTAGCT',
        pattern: 'TAGC',
        description: 'Búsqueda en secuencia genética con repeticiones',
        category: 'bioinformatics',
        expectedMatches: 3
    },
    {
        name: 'Código Fuente',
        text: 'function search(text, pattern) { return text.indexOf(pattern); }',
        pattern: 'pattern',
        description: 'Búsqueda en código JavaScript con sintaxis',
        category: 'programming',
        expectedMatches: 2
    },
    {
        name: 'Lorem Ipsum',
        text: 'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
        pattern: 'dolor',
        description: 'Texto en latín con múltiples ocurrencias',
        category: 'text',
        expectedMatches: 2
    },
    {
        name: 'Patrón Repetitivo',
        text: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        pattern: 'aaaaaa',
        description: 'Caso extremo con patrón muy repetitivo',
        category: 'extreme',
        expectedMatches: 35
    },
    {
        name: 'Sin Coincidencias',
        text: 'abcdefghijklmnopqrstuvwxyz',
        pattern: '123',
        description: 'Prueba de caso sin coincidencias',
        category: 'basic',
        expectedMatches: 0
    },
    {
        name: 'Unicode y Caracteres Especiales',
        text: 'Hola mundo 🌍 ¡Hola! ¿Cómo estás?',
        pattern: 'Hola',
        description: 'Texto con caracteres Unicode y puntuación',
        category: 'unicode',
        expectedMatches: 2
    },
    {
        name: 'Texto Muy Largo',
        text: 'a'.repeat(1000),
        pattern: 'a'.repeat(100),
        description: 'Prueba de rendimiento con textos extensos',
        category: 'extreme',
        expectedMatches: 901
    },
    {
        name: 'Patrón Más Largo que Texto',
        text: 'abc',
        pattern: 'abcdef',
        description: 'Caso donde el patrón es más largo que el texto',
        category: 'edge-case',
        expectedMatches: 0
    },
    {
        name: 'Patrón Vacío',
        text: 'texto cualquiera',
        pattern: '',
        description: 'Caso especial con patrón vacío',
        category: 'edge-case',
        expectedMatches: 0
    }
];

const PERFORMANCE_TESTS = [
    {
        name: 'Pequeño',
        text: 'abc',
        pattern: 'a',
        size: 'small',
        description: 'Texto y patrón muy pequeños'
    },
    {
        name: 'Mediano',
        text: 'Lorem ipsum dolor sit amet '.repeat(10),
        pattern: 'dolor',
        size: 'medium',
        description: 'Texto de tamaño moderado'
    },
    {
        name: 'Grande',
        text: 'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor '.repeat(50),
        pattern: 'consectetur',
        size: 'large',
        description: 'Texto extenso para prueba de rendimiento'
    },
    {
        name: 'Muy Grande',
        text: 'a'.repeat(10000),
        pattern: 'aaa',
        size: 'very-large',
        description: 'Texto extremadamente grande'
    }
];

// Export to global scope
window.TEST_CASES = TEST_CASES;
window.PERFORMANCE_TESTS = PERFORMANCE_TESTS;