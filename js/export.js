function exportToPDF(data) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.setTextColor(59, 130, 246);
    doc.text('INFORME DE ANÁLISIS DE ALGORITMO', 105, 20, null, null, 'center');
    
    // Add subtitle
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);
    doc.text('Sistema de Comparación de Textos', 105, 30, null, null, 'center');
    
    // Add date
    doc.setFontSize(10);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 45);
    doc.text(`Hora: ${new Date().toLocaleTimeString()}`, 20, 52);
    
    // Algorithm info
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(`Algoritmo: ${data.algorithm}`, 20, 70);
    
    doc.setFontSize(10);
    doc.text(`Complejidad Temporal: ${data.complexity.time}`, 20, 80);
    doc.text(`Complejidad Espacial: ${data.complexity.space}`, 20, 87);
    
    // Text and pattern info
    doc.setFontSize(12);
    doc.text('Datos de Entrada:', 20, 100);
    
    doc.setFontSize(10);
    doc.text(`Longitud del Texto: ${data.text.length} caracteres`, 30, 110);
    doc.text(`Longitud del Patrón: ${data.pattern.length} caracteres`, 30, 117);
    
    // Results
    doc.setFontSize(12);
    doc.text('Resultados:', 20, 135);
    
    doc.setFontSize(10);
    doc.text(`Coincidencias Encontradas: ${data.results.matchCount}`, 30, 145);
    doc.text(`Comparaciones Realizadas: ${data.results.comparisons}`, 30, 152);
    doc.text(`Tiempo de Ejecución: ${data.results.executionTime} ms`, 30, 159);
    doc.text(`Eficiencia: ${data.results.efficiency}%`, 30, 166);
    
    // Matches positions
    if (data.results.matches.length > 0) {
        doc.text('Posiciones:', 30, 180);
        const positions = data.results.matches.join(', ');
        const lines = doc.splitTextToSize(`Posiciones encontradas: ${positions}`, 150);
        doc.text(lines, 40, 187);
    }
    
    // Add footer
    const pageCount = doc.internal.getNumberOfPages();
    for(let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(100, 116, 139);
        doc.text(`Página ${i} de ${pageCount}`, 105, 285, null, null, 'center');
        doc.text('Sistema de Análisis de Algoritmos - Proyecto Final', 105, 290, null, null, 'center');
    }
    
    // Save the PDF
    doc.save(`informe_${data.algorithm.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
}

function exportToCSV(data, filename) {
    if (!Array.isArray(data)) {
        data = [data];
    }
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => {
        return Object.values(item).map(value => {
            if (typeof value === 'object') {
                return JSON.stringify(value);
            }
            return `"${value}"`;
        }).join(',');
    });
    
    const csvContent = [headers, ...rows].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportToJSON(data, filename) {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Export to global scope
window.exportToPDF = exportToPDF;
window.exportToCSV = exportToCSV;
window.exportToJSON = exportToJSON;