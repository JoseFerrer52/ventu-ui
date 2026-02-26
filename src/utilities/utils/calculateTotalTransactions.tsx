/**
 * Calculates the total number of transactions (Income + Expense) overall, 
 * and the percentage change in the transaction count from the previous month 
 * to the current month.
 *
 * @param {Object} data Un objeto que contiene dos arrays: { income: Array<Object>, expense: Array<Object> }.
 * @returns {Object} Un objeto que contiene:
 * - totalTransactions: Conteo total de transacciones (número entero).
 * - percentageChange: Porcentaje de cambio vs. mes anterior (número, 2 decimales).
 * - colorClass: Clase CSS para indicar crecimiento (verde), caída (rojo) o neutro.
 */
export function calculateTotalTransactions(data) {
    const { income, expense } = data; // Destructuración para obtener ambos arrays

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Calcular mes y año anterior
    let previousMonth = currentMonth - 1;
    let previousYear = currentYear;

    if (previousMonth < 0) {
        previousMonth = 11; // Diciembre
        previousYear -= 1; 
    }

    // --- Acumuladores ---
    let totalTransactions = 0;
    let currentMonthCount = 0;
    let previousMonthCount = 0;

    // --- Función de procesamiento auxiliar ---
    const processTransactions = (transactions) => {
        // Nos aseguramos de que sea un array válido
        if (!Array.isArray(transactions)) return;
        
        // 1. Cálculo General (Total)
        totalTransactions += transactions.length;

        // 2. Cálculo Mensual (Comparación)
        transactions.forEach(transaction => {
            if (transaction.date) {
                const transactionDate = new Date(transaction.date);
                const month = transactionDate.getMonth();
                const year = transactionDate.getFullYear();

                const isCurrentMonth = month === currentMonth && year === currentYear;
                const isPreviousMonth = month === previousMonth && year === previousYear;

                if (isCurrentMonth) {
                    currentMonthCount += 1;
                } else if (isPreviousMonth) {
                    previousMonthCount += 1;
                }
            }
        });
    };

    // --- Procesar Ingresos y Egresos ---
    processTransactions(income);
    processTransactions(expense);

    // 3. Calcular el Porcentaje de Cambio de Transacciones
    let percentageChange = 0;

    if (previousMonthCount > 0) {
        // Fórmula: ((Actual - Anterior) / Anterior) * 100
        percentageChange = ((currentMonthCount - previousMonthCount) / previousMonthCount) * 100;
    } else if (currentMonthCount > 0) {
        // Si el mes pasado fue 0 y este mes es positivo, asumimos un gran crecimiento (100%).
        percentageChange = 100;
    } 
    // Si ambos son 0, percentageChange queda en 0.

    // 4. Aplicar la lógica de color al porcentaje
    let colorClass = '';
    if (percentageChange > 0) {
        colorClass = 'text-green-500';
    } else if (percentageChange < 0) {
        colorClass = 'text-red-500'; 
    } else {
        colorClass = '';
    }

    // 5. Retornar el resultado
    return {
        // Conteo total (número entero)
        totalTransactions: totalTransactions, 
        
        // Porcentaje de cambio redondeado a 2 decimales (número)
        percentageChange: parseFloat(percentageChange.toFixed(2)), 
        
        colorClass: colorClass
    };
}