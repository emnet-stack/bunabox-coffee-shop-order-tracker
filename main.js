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
console.log(shop.location.city);
console.log(orders.length);
console.log(orders[2].note);
console.log(orders[0].note);