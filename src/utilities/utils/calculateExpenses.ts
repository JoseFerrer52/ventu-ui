/**
 * Calculates the overall total revenue and the percentage change of revenue 
 * from the previous month to the current month.
 *
 * @param {Array<Object>} expenses The array of transaction objects.
 * @returns {Object} An object containing the overall total (string, 2 decimals),
 * the percentage change (number, 2 decimals), and the color class.
 */
export function calculateExpenses(expenses) {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Calculate previous month and year
    let previousMonth = currentMonth - 1;
    let previousYear = currentYear;

    if (previousMonth < 0) {
        previousMonth = 11; // December
        previousYear -= 1; // Previous year
    }

    let totalOverall = 0;
    let currentMonthExpenses = 0;
    let previousMonthExpenses = 0;

    // 1. Filter only "Ingreso" (Income) transactions
    const justIncome = expenses.filter(transaction => 
        transaction.typeTransaction === "Egreso"
    );

    // 2. Calculate the Overall Total Revenue
    totalOverall = justIncome.reduce((accumulator, transaction) => {
        const amount = parseFloat(transaction.amount) || 0;
        return accumulator + amount;
    }, 0);

    // 3. Calculate revenue for the Current Month and Previous Month
    justIncome.forEach(transaction => {
        if (!transaction.date) return;

        const transactionDate = new Date(transaction.date);
        const month = transactionDate.getMonth();
        const year = transactionDate.getFullYear();
        const amount = parseFloat(transaction.amount) || 0;

        if (month === currentMonth && year === currentYear) {
            currentMonthExpenses += amount;
        } else if (month === previousMonth && year === previousYear) {
            previousMonthExpenses += amount;
        }
    });

    // 4. Calculate the Percentage Change
    let percentageChange = 0;

    if (currentMonthExpenses > 0) {
        // Formula: ((Current - Previous) / Previous) * 100
        percentageChange = ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100;
    } else if (currentMonthExpenses > 0) {
        // If previous month was 0 and current month is positive, assume 100% growth
        percentageChange = 100;
    }
    // If both are 0, percentageChange remains 0.

    // 5. Apply the color logic based on the percentage
    let colorClass = '';
    if (percentageChange > 0) {
        colorClass = 'text-green-500';
    } else if (percentageChange < 0) {
        // Adding red class for a negative percentage for completeness
        colorClass = 'text-red-500'; 
    } else {
        colorClass = '';
    }

    // 6. Return the result
    return {
        // Total overall rounded to 2 decimals (string)
        totalOverall: totalOverall.toFixed(2), 
        
        // Percentage change rounded to 2 decimals (number)
        percentageChange: parseFloat(percentageChange.toFixed(2)), 
        
        colorClass: colorClass
    };
}