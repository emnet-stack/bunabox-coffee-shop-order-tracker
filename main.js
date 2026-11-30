// ============================================
// BUNABOX COFFEE SHOP ORDER TRACKER
// ============================================

// ---------- SHOP DATA ----------
const shop = {
  name: "BunaBox",
  owner: "Hana",
  location: {
    city: "Addis Ababa",
    area: "Bole",
  },
  hours: {
    open: "07:00",
    close: "20:00",
  },
};

// ---------- ORDER DATA ----------
const orders = [
  { id: 1, customer: "Abel",   item: "Coffee",    quantity: 2, pricePerItem: 80,  status: "Paid" },
  { id: 2, customer: "Sara",   item: "Tea",       quantity: 1, pricePerItem: 40,  status: "Paid" },
  { id: 3, customer: "Dawit",  item: "Sandwich",  quantity: 2, pricePerItem: 120, status: "Pending", note: "Extra cheese" },
  { id: 4, customer: "Liya",   item: "Macchiato", quantity: 1, pricePerItem: 100, status: "Paid" },
  { id: 5, customer: "Mahi",   item: "Juice",     quantity: 1, pricePerItem: 90,  status: "Paid", note: "No sugar" },
  { id: 6, customer: "Nahom",  item: "Cake",      quantity: 2, pricePerItem: 70,  status: "Pending" },
  // Extra challenge orders
  { id: 7, customer: "Selam",  item: "Coffee",    quantity: 3, pricePerItem: 80,  status: "Paid" },
  { id: 8, customer: "Yonas",  item: "Tea",       quantity: 2, pricePerItem: 40,  status: "Pending", note: "Takeaway" },
  { id: 9, customer: "Hiwot",  item: "Sandwich",  quantity: 1, pricePerItem: 120, status: "Paid" },
];

// ---------- QUICK CHECK (temporary) ----------
// ---------- CORE FUNCTIONS ----------

// Function declaration: total price of a single order
function calculateOrderTotal(order) {
  return order.quantity * order.pricePerItem;
}

// Function expression with a default parameter
const formatCurrency = function (amount, currency = "ETB") {
  // toFixed() returns a STRING, so Number() converts it back.
  // This also drops useless decimals: 750.00 -> 750
  return `${Number(amount.toFixed(2))} ${currency}`;
};

// Arrow functions: small, reusable checks
const isPaid = (order) => order.status === "Paid";
const isPending = (order) => order.status === "Pending";

// Arrow function used as a reduce() callback
const sumTotals = (sum, order) => sum + calculateOrderTotal(order);

// Higher-order function: receives another function (callback) as an argument
function filterOrders(orderList, predicate) {
  return orderList.filter(predicate);
}

// Variables below only exist inside this function (function scope)
function getFinancialSummary(orderList) {
  const revenue = filterOrders(orderList, isPaid).reduce(sumTotals, 0);
  const outstanding = filterOrders(orderList, isPending).reduce(sumTotals, 0);
  const totalValue = revenue + outstanding;
  const average = orderList.length > 0 ? totalValue / orderList.length : 0;

  return { revenue, outstanding, totalValue, average };
}

// ---------- QUICK CHECK (temporary) ----------
const orderTotals = orders.map(calculateOrderTotal);
console.log("Order totals:", orderTotals);
console.log("Paid orders:", filterOrders(orders, isPaid).length);
console.log("Pending orders:", filterOrders(orders, isPending).length);

const summary = getFinancialSummary(orders);
console.log("Revenue:", formatCurrency(summary.revenue));
console.log("Outstanding:", formatCurrency(summary.outstanding));
console.log("Total value:", formatCurrency(summary.totalValue));
console.log("Average:", formatCurrency(summary.average));
console.log("Other currency:", formatCurrency(5, "USD"));