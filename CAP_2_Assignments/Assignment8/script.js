let menu = [
    { itemId: 1, itemName: "Pizza", price: 299, available: true },
    { itemId: 2, itemName: "Burger", price: 149, available: true },
    { itemId: 3, itemName: "Pasta", price: 199, available: true },
    { itemId: 4, itemName: "Sandwich", price: 99, available: false },
    { itemId: 5, itemName: "Biryani", price: 249, available: true }
];

function orderFood() {
    let numberValue = 10;
    let stringValue = "Food";
    let booleanValue = true;
    let nullValue = null;
    let undefinedValue;
    let objectValue = { restaurant: "Tasty Bites" };
    let arrayValue = ["Pizza", "Burger"];

    console.log(
        numberValue,
        stringValue,
        booleanValue,
        nullValue,
        undefinedValue,
        objectValue,
        arrayValue
    );

    let customerName = prompt("Enter your name:");
    if (customerName === null || customerName.trim() === "") {
        alert("Customer name is required.");
        return;
    }

    let quantity = Number(prompt("Enter quantity:"));
    if (!Number.isInteger(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    let isRegistered = confirm("Are you a registered member?");

    let itemId = Number(prompt(
        "Enter Item ID (1-5):\n" +
        "1 Pizza - Rs.299\n" +
        "2 Burger - Rs.149\n" +
        "3 Pasta - Rs.199\n" +
        "4 Sandwich - Rs.99\n" +
        "5 Biryani - Rs.249"
    ));

    let selectedItem = menu.find(function(item) {
        return item.itemId === itemId;
    });

    if (!selectedItem) {
        alert("Please enter a valid item ID.");
        return;
    }

    if (!selectedItem.available) {
        alert(selectedItem.itemName + " is currently unavailable.");
        return;
    }

    console.log("Selected item:", selectedItem);

    let availableItems = menu.filter(function(item) {
        return item.available;
    }).map(function(item) {
        return item.itemName;
    });
    console.log("Available items:", availableItems);

    let itemsBelowTwoHundred = menu.filter(function(item) {
        return item.price < 200;
    });
    console.log("Items below Rs.200:", itemsBelowTwoHundred);

    menu.forEach(function(item) {
        console.log(item.itemName + " - Rs." + item.price);
    });

    let menuTotal = menu.reduce(function(total, item) {
        return total + item.price;
    }, 0);
    console.log("Menu total:", menuTotal);

    let totalAmount = selectedItem.price * quantity;
    let isBigOrder = totalAmount >= 500;
    let discountPercent;

    if (!isBigOrder) {
        discountPercent = 0;
    } else if (isRegistered) {
        discountPercent = 15;
    } else {
        discountPercent = 5;
    }

    let discountAmount = totalAmount * discountPercent / 100;
    let finalAmount = totalAmount - discountAmount;

    let summary =
        "Customer: " + customerName + "\n" +
        "Item: " + selectedItem.itemName + "\n" +
        "Quantity: " + quantity + "\n" +
        "Total: Rs." + totalAmount + "\n" +
        "Discount: Rs." + discountAmount + " (" + discountPercent + "%)\n" +
        "Final Payable: Rs." + finalAmount;

    document.getElementById("output").innerText = summary;
    alert(summary);
}
