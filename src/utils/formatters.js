/**
 * Currency symbol mapping with full support for USD ($), EUR (€), GBP (£), and LKR (Rs.)
 */
export const getCurrencySymbol = (currency = 'USD') => {
  switch (currency.toUpperCase()) {
    case 'EUR':
      return '€';
    case 'GBP':
      return '£';
    case 'LKR':
      return 'Rs. ';
    case 'USD':
    default:
      return '$';
  }
};

/**
 * Format currency amount with accurate currency symbol prefix and decimal places
 */
export const formatCurrency = (amount, currency = 'USD') => {
  const symbol = getCurrencySymbol(currency);
  const num = Number(amount) || 0;
  const absAmount = Math.abs(num);
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absAmount);

  return `${num < 0 ? '-' : ''}${symbol}${formatted}`;
};

/**
 * Format standard readable dates
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Export transactions to CSV
 */
export const exportToCSV = (transactions, filename = 'finflow_transactions.csv') => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions available to export.');
    return;
  }

  const headers = ['ID', 'Title', 'Category', 'Type', 'Amount', 'Date', 'Status', 'Payment Method', 'Notes'];
  const rows = transactions.map((t) => [
    `"${t.id}"`,
    `"${(t.title || '').replace(/"/g, '""')}"`,
    `"${t.category || ''}"`,
    `"${t.type || ''}"`,
    t.amount,
    `"${t.date || ''}"`,
    `"${t.status || ''}"`,
    `"${t.paymentMethod || 'N/A'}"`,
    `"${(t.notes || '').replace(/"/g, '""')}"`,
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
