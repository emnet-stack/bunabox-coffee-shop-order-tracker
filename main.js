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

// ---------- ANALYSIS FUNCTIONS ----------

// find(): returns the FIRST matching order, or undefined if none match
const findOrderByCustomer = (orderList, customerName) =>
  orderList.find(
    (order) => order.customer.toLowerCase() === customerName.toLowerCase()
  );

// Destructuring in the parameter: pulls `item` straight out of each order
const filterByItem = (orderList, itemName) =>
  orderList.filter(({ item }) => item.toLowerCase() === itemName.toLowerCase());

function getMostExpensiveOrder(orderList) {
  return orderList.reduce((highest, order) =>
    calculateOrderTotal(order) > calculateOrderTotal(highest) ? order : highest
  );
}

function getCheapestOrder(orderList) {
  return orderList.reduce((lowest, order) =>
    calculateOrderTotal(order) < calculateOrderTotal(lowest) ? order : lowest
  );
}

// Set removes duplicates; spread turns the Set back into an array
const getUniqueItems = (orderList) => [
  ...new Set(orderList.map((order) => order.item)),
];

// Orders containing more than two items
const countLargeOrders = (orderList) =>
  orderList.filter((order) => order.quantity > 2).length;

// Extra revenue if every pending order were paid
const getAdditionalRevenueIfAllPaid = (orderList) =>
  filterOrders(orderList, isPending).reduce(sumTotals, 0);

// Logical operator: BOTH conditions must be true
const isHighValuePending = (order) =>
  isPending(order) && calculateOrderTotal(order) >= 200;

// Group orders by payment status -> { Paid: [...], Pending: [...] }
function groupByStatus(orderList) {
  return orderList.reduce((groups, order) => {
    const existing = groups[order.status] ?? [];
    groups[order.status] = [...existing, order];
    return groups;
  }, {});
}

// switch statement
function describeStatus(status) {
  switch (status) {
    case "Paid":
      return "settled";
    case "Pending":
      return "awaiting payment";
    default:
      return "unknown status";
  }
}

// ---------- QUICK CHECK (temporary) ----------
console.log(findOrderByCustomer(orders, "liya")?.item);
console.log(getMostExpensiveOrder(orders).customer);
console.log(getCheapestOrder(orders).customer);
console.log(getUniqueItems(orders));
console.log(countLargeOrders(orders));
console.log(getAdditionalRevenueIfAllPaid(orders));
console.log(Object.keys(groupByStatus(orders)));