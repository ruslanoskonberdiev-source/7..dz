const orders = [
  {
    id: 1,
    customer: "Бека",
    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },
      { name: "Мышь", price: 1500, quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Айгерим",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол", price: 1000, quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Гульнара",
    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },
      { name: "Монитор", price: 12000, quantity: 1 }
    ]
  }
];
 var totalRevenue = 0;
var maxOrder = { customer: "", total: 0 };

orders.forEach(order => {
  var orderSum = 0;

  order.items.forEach(item => {
    orderSum += item.price * item.quantity;
  });

  console.log(`Заказ ${order.id} (${order.customer}): ${orderSum} сом`);
  
  totalRevenue += orderSum;

  if (orderSum > maxOrder.total) {
    maxOrder = { customer: order.customer, total: orderSum };
  }
});

console.log("Общий доход магазина:", totalRevenue, "сом");

console.log("Самый дорогой заказ сделал:", maxOrder.customer, "-", maxOrder.total, "сом");


var  productStats = {};

orders.forEach(order => {
  order.items.forEach(item => {
    if (!productStats[item.name]) {
      productStats[item.name] = 0;
    }
    productStats[item.name] += item.quantity;
  });
});

console.log("Проданные товары:");
for (var product in productStats) {
  console.log(`${product}: ${productStats[product]} шт`);
}

var popularProduct = "";
var maxCount = 0;

for (var product in productStats) {
  if (productStats[product] > maxCount) {
    maxCount = productStats[product];
    popularProduct = product;
  }
}

console.log("Самый популярный товар:", popularProduct, "-", maxCount, "шт");