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

//part 4.2
// ---------- REPORT HELPERS ----------
const LINE_WIDTH = 50;
const divider = (char = "-") => char.repeat(LINE_WIDTH);
const center = (text) =>
  text.padStart(Math.floor((LINE_WIDTH + text.length) / 2));
const labelValue = (label, value) => `${label.padEnd(24)}${value}`;
const formatOrderId = (id) => `#${String(id).padStart(3, "0")}`;

function formatOrderRow(order) {
  const { id, customer, item, quantity, status } = order; // destructuring
  const total = calculateOrderTotal(order);
  return (
    formatOrderId(id).padEnd(7) +
    customer.padEnd(10) +
    item.padEnd(11) +
    String(quantity).padStart(3) +
    String(total).padStart(8) +
    `   ${status}`
  );
}

// Rest parameter: ...lines collects all extra arguments into an array
function printSection(title, ...lines) {
  console.log(`\n${title}`);
  console.log(divider());
  lines.forEach((line) => console.log(line));
}

function printCustomerSearch(customerName) {
  const found = findOrderByCustomer(orders, customerName);

  if (!found) {
    printSection(
      "CUSTOMER SEARCH",
      `Searching for: ${customerName}`,
      "Result: no order found"
    );
    return;
  }

  const { customer, item, quantity, status, note } = found;
  printSection(
    "CUSTOMER SEARCH",
    `Searching for: ${customerName}`,
    `Customer: ${customer}`,
    `Item: ${item}`,
    `Quantity: ${quantity}`,
    `Payment Status: ${status}`,
    `Note: ${note?.trim() ?? "None"}`
  );
}

// ---------- MAIN REPORT ----------
function printReport() {
  const { name, owner, location: { city, area }, hours } = shop; // nested destructuring
  const stats = getFinancialSummary(orders);
  const paidCount = filterOrders(orders, isPaid).length;
  const pendingCount = filterOrders(orders, isPending).length;
  const mostExpensive = getMostExpensiveOrder(orders);
  const cheapest = getCheapestOrder(orders);
  const collectionRate = Math.round((stats.revenue / stats.totalValue) * 100);

  // Header
  console.log(divider("="));
  console.log(center(`${name.toUpperCase()} COFFEE SHOP`));
  console.log(center("DAILY REPORT"));
  console.log(divider("="));

  printSection(
    "SHOP INFORMATION",
    `Shop: ${name}`,
    `Location: ${area}, ${city}`,
    `Owner: ${owner}`,
    `Hours: ${hours.open} - ${hours.close}`
  );

  // Orders table (forEach loop)
  console.log("\nCUSTOMER ORDERS");
  console.log(divider());
  console.log("Order  Customer  Item       Qty   Total   Status");
  console.log(divider());
  orders.forEach((order) => console.log(formatOrderRow(order)));
  console.log(divider());

  printSection(
    "ORDER SUMMARY",
    labelValue("Total Orders:", orders.length),
    labelValue("Paid Orders:", paidCount),
    labelValue("Pending Orders:", pendingCount),
    labelValue("Orders over 2 items:", countLargeOrders(orders))
  );

  printSection(
    "FINANCIAL SUMMARY",
    labelValue("Revenue Collected:", formatCurrency(stats.revenue)),
    labelValue("Outstanding Amount:", formatCurrency(stats.outstanding)),
    labelValue("Total Order Value:", formatCurrency(stats.totalValue)),
    labelValue("Average Order Value:", formatCurrency(stats.average)),
    labelValue("Extra if all paid:", formatCurrency(getAdditionalRevenueIfAllPaid(orders)))
  );

  printSection(
    "MOST EXPENSIVE ORDER",
    `Customer: ${mostExpensive.customer}`,
    `Item: ${mostExpensive.item}`,
    `Order Total: ${formatCurrency(calculateOrderTotal(mostExpensive))}`,
    `Payment Status: ${mostExpensive.status} (${describeStatus(mostExpensive.status)})`
  );

  printSection(
    "CHEAPEST ORDER",
    `${cheapest.customer}, ${cheapest.item}, ${formatCurrency(calculateOrderTotal(cheapest))}`
  );

  // Unique items (for...of loop)
  console.log("\nUNIQUE ITEMS ORDERED");
  console.log(divider());
  for (const item of getUniqueItems(orders)) {
    console.log(item);
  }

  // Optional chaining + falsy fallback
  printSection(
    "ORDER NOTES",
    ...orders.map(
      (order) =>
        `${formatOrderId(order.id)} ${order.customer.padEnd(8)}${order.note?.trim() || "-"}`
    )
  );

  printSection(
    "ORDERS BY PAYMENT STATUS",
    ...Object.entries(groupByStatus(orders)).map(
      ([status, list]) =>
        `${status} (${list.length}): ${list.map((o) => o.customer).join(", ")}`
    )
  );

  printSection(
    "FILTER: COFFEE ORDERS",
    ...filterByItem(orders, "coffee").map(
      (o) => `${formatOrderId(o.id)} ${o.customer} x${o.quantity}`
    )
  );

  printSection(
    "FOLLOW UP (PENDING, 200+ ETB)",
    ...orders
      .filter(isHighValuePending)
      .map((o) => `${o.customer}: ${formatCurrency(calculateOrderTotal(o))}`)
  );

  printCustomerSearch("Liya");
  printCustomerSearch("Zelalem"); // not found -> demonstrates the else path

  // let + if/else if/else
  let verdict;
  if (collectionRate >= 80) {
    verdict = "Excellent collection day.";
  } else if (collectionRate >= 50) {
    verdict = "Decent day, follow up on pending payments.";
  } else {
    verdict = "Low collection, chase pending payments.";
  }

  printSection(
    "DAILY SUMMARY",
    `${paidCount + pendingCount} orders, ${formatCurrency(stats.revenue)} collected (${collectionRate}%)`,
    verdict
  );

  console.log(`\n${divider("=")}`);
  console.log(center("END OF REPORT"));
  console.log(divider("="));
}

// ---------- TYPE CONVERSION & TRUTHINESS DEMO ----------
function demonstrateTypeConversion() {
  const priceFromText = "80"; // imagine this arrived as text from a form

  console.log("\nCONCEPT DEMO: TYPE COERCION");
  console.log(divider());
  console.log(`"80" + 20 = ${priceFromText + 20}`); // + prefers string concatenation
  console.log(`"80" * 2 = ${priceFromText * 2}`); // * forces a number
  console.log(`Number("80") + 20 = ${Number(priceFromText) + 20}`); // explicit conversion
  console.log(`Number("abc") = ${Number("abc")}`);
  console.log(`"2" == 2 -> ${"2" == 2}, "2" === 2 -> ${"2" === 2}`);
  console.log(`String(120) + "!" = ${String(120) + "!"}`);

  console.log("\nCONCEPT DEMO: TRUTHY / FALSY");
  console.log(divider());
  [
    ["0", 0],
    ["empty string", ""],
    ["null", null],
    ["undefined", undefined],
    ["NaN", NaN],
    ["'0' (string)", "0"],
  ].forEach(([label, value]) =>
    console.log(`${label.padEnd(14)} -> ${value ? "truthy" : "falsy"}`)
  );
}

// ---------- RUN ----------
printReport();
demonstrateTypeConversion();

// part 5

// ---------- EXTRA: DISCOUNTS ----------
const DISCOUNT_ITEMS = ["Coffee", "Tea"];

// Default parameter: percent falls back to 10 if not provided
const applyDiscount = (amount, percent = 10) => amount - (amount * percent) / 100;

function printDiscountPreview(orderList, percent = 10, eligibleItems = DISCOUNT_ITEMS) {
  const eligible = orderList.filter(({ item }) => eligibleItems.includes(item));

  const lines = eligible.map((order) => {
    const original = calculateOrderTotal(order);
    const discounted = applyDiscount(original, percent);
    return `${formatOrderId(order.id)} ${order.customer.padEnd(8)}${order.item.padEnd(9)}${formatCurrency(original)} -> ${formatCurrency(discounted)}`;
  });

  const totalSavings = eligible.reduce((sum, order) => {
    const original = calculateOrderTotal(order);
    return sum + (original - applyDiscount(original, percent));
  }, 0);

  printSection(
    `DISCOUNT PREVIEW (${percent}% off ${eligibleItems.join(", ")})`,
    ...lines,
    `Total savings: ${formatCurrency(totalSavings)}`
  );
}

// ---------- EXTRA: SPREAD UPDATE (NO MUTATION) ----------
function demonstrateSpreadUpdate() {
  const original = orders[2]; // Dawit's pending order
  const updated = { ...original, status: "Paid", note: "Paid at counter" };

  printSection(
    "SPREAD UPDATE (ORIGINAL UNCHANGED)",
    `Original: ${original.customer} is ${original.status}`,
    `Updated:  ${updated.customer} is ${updated.status}`,
    `Original still: ${orders[2].status}`,
    `Same object? ${original === updated}`
  );
}

// ---------- ACCESSING AND UPDATING OBJECT PROPERTIES ----------
function demonstratePropertyUpdates() {
  // const stops reassignment of walkIn, not changes to its properties
  const walkIn = {
    id: 10,
    customer: "Kidist",
    item: "Juice",
    quantity: 1,
    pricePerItem: 90,
    status: "Pending",
  };
  walkIn.status = "Paid"; // dot notation update
  walkIn["note"] = "Paid in cash"; // bracket notation: add a new property

  // Spread is a SHALLOW copy, so nested objects need their own spread
  const shopCopy = { ...shop, hours: { ...shop.hours } };
  shopCopy.hours.close = "21:00";

  printSection(
    "OBJECT PROPERTY UPDATES",
    `Walk-in: ${walkIn.customer} is ${walkIn.status} (${walkIn.note})`,
    `Copy closes at: ${shopCopy.hours.close}`,
    `Original closes at: ${shop.hours.close}`
  );
}

// ---------- EXTRA: JSON REPORT ----------
function buildJsonReport(orderList) {
  const { revenue, outstanding, totalValue, average } = getFinancialSummary(orderList);
  const mostExpensive = getMostExpensiveOrder(orderList);

  return {
    shop,
    orderStats: {
      totalOrders: orderList.length,
      paidOrders: filterOrders(orderList, isPaid).length,
      pendingOrders: filterOrders(orderList, isPending).length,
      ordersOverTwoItems: countLargeOrders(orderList),
      uniqueItems: getUniqueItems(orderList),
      mostExpensiveOrder: {
        customer: mostExpensive.customer,
        item: mostExpensive.item,
        total: calculateOrderTotal(mostExpensive),
      },
    },
    financials: {
      revenue,
      outstanding,
      totalValue,
      averageOrderValue: Number(average.toFixed(2)),
      additionalRevenueIfAllPaid: getAdditionalRevenueIfAllPaid(orderList),
    },
  };
}

function printJsonDemo() {
  const report = buildJsonReport(orders);
  const json = JSON.stringify(report, null, 2); // object -> JSON string

  console.log("\nJSON REPORT");
  console.log(divider());
  console.log(json);

  const parsed = JSON.parse(json); // JSON string -> object again
  const restoredOrders = JSON.parse(JSON.stringify(orders));

  let invalidJsonResult = "no error";
  try {
    JSON.parse("{bad json}");
  } catch (error) {
    invalidJsonResult = error.name;
  }

  printSection(
    "READING JSON BACK",
    `typeof json: ${typeof json}`,
    `typeof parsed: ${typeof parsed}`,
    `Revenue from JSON: ${formatCurrency(parsed.financials.revenue)}`,
    `Most expensive: ${parsed.orderStats.mostExpensiveOrder.customer}`,
    `Unique items in JSON: ${parsed.orderStats.uniqueItems.length}`,
    `Orders restored: ${restoredOrders.length}, same array? ${restoredOrders === orders}`,
    `One order as JSON: ${JSON.stringify(orders[2])}`,
    `Invalid JSON caught: ${invalidJsonResult}`
  );
}

