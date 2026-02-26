/**
 * Calculates the overall total Net Profit and the percentage change in Net Profit 
 * from the previous month to the current month, using separate income and expense arrays.
 * * @param {Object} data Un objeto que contiene dos arrays: { income: Array<Object>, expense: Array<Object> }.
 * @returns {Object} Un objeto que contiene:
 * - totalNetProfit: Ganancia Neta total (string, 2 decimales).
 * - percentageChange: Porcentaje de cambio vs. mes anterior (número, 2 decimales).
 * - colorClass: Clase CSS para indicar crecimiento (verde), caída (rojo) o neutro.
 */
export function calculateNetProfit(data) {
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
    let totalRevenue = 0;
    let totalExpenses = 0;

    let currentMonthRevenue = 0;
    let currentMonthExpenses = 0;
    let previousMonthRevenue = 0;
    let previousMonthExpenses = 0;

    // --- Función de procesamiento auxiliar para ambos arrays ---
    const processTransactions = (transactions, isIncome) => {
        transactions.forEach(transaction => {
            const amount = parseFloat(transaction.amount || transaction.income || transaction.expense) || 0; // Manejamos 'amount' o posibles nombres de campo
            
            // 1. Cálculo General (Total)
            if (isIncome) {
                totalRevenue += amount;
            } else {
                totalExpenses += amount;
            }

            // 2. Cálculo Mensual (Comparación)
            if (transaction.date) {
                const transactionDate = new Date(transaction.date);
                const month = transactionDate.getMonth();
                const year = transactionDate.getFullYear();

                const isCurrentMonth = month === currentMonth && year === currentYear;
                const isPreviousMonth = month === previousMonth && year === previousYear;

                if (isCurrentMonth) {
                    if (isIncome) currentMonthRevenue += amount;
                    else currentMonthExpenses += amount;
                } else if (isPreviousMonth) {
                    if (isIncome) previousMonthRevenue += amount;
                    else previousMonthExpenses += amount;
                }
            }
        });
    };

    // --- Procesar Ingresos y Egresos ---
    if (Array.isArray(income)) processTransactions(income, true); // true = es Ingreso
    if (Array.isArray(expense)) processTransactions(expense, false); // false = es Egreso

    // 3. Calcular la Ganancia Neta (Net Profit)
    const totalNetProfit = totalRevenue - totalExpenses;
    const currentMonthNetProfit = currentMonthRevenue - currentMonthExpenses;
    const previousMonthNetProfit = previousMonthRevenue - previousMonthExpenses;

    // 4. Calcular el Porcentaje de Cambio de la Ganancia Neta
    let percentageChange = 0;

    if (previousMonthNetProfit !== 0) {
        // Fórmula de cambio porcentual vs. mes anterior (usando valor absoluto en el denominador para manejar transición pérdida -> ganancia)
        percentageChange = ((currentMonthNetProfit - previousMonthNetProfit) / Math.abs(previousMonthNetProfit)) * 100;
    } else if (currentMonthNetProfit > 0) {
        // Crecimiento de 0 a positivo (Gran crecimiento)
        percentageChange = 100;
    } 
    // Si ambos son 0, percentageChange queda en 0.

    // 5. Aplicar la lógica de color al porcentaje
    let colorClass = '';
    if (percentageChange > 0) {
        colorClass = 'text-green-500';
    } else if (percentageChange < 0) {
        colorClass = 'text-red-500'; 
    } else {
        colorClass = '';
    }

    // 6. Retornar el resultado
    return {
        totalNetProfit: totalNetProfit.toFixed(2), 
        percentageChange: parseFloat(percentageChange.toFixed(2)), 
        colorClass: colorClass
    };
}