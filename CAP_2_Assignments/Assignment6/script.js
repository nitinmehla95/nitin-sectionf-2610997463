function generateBill() {
    let customerName = prompt("Enter customer name:");
    if (customerName === null || customerName.trim() === "") {
        alert("Customer name is required.");
        return;
    }

    let purchaseAmount = Number(prompt("Enter purchase amount:"));
    if (!Number.isFinite(purchaseAmount) || purchaseAmount <= 0) {
        alert("Please enter a valid purchase amount.");
        return;
    }

    let isPremium = confirm("Are you a premium member?");

    let numberValue = 100;
    let stringValue = "Hello";
    let booleanValue = true;
    let nullValue = null;
    let undefinedValue;
    let objectValue = {
        name: customerName,
        amount: purchaseAmount
    };
    let arrayValue = ["Shirt", "Shoes", "Watch"];

    console.log(
        numberValue,
        stringValue,
        booleanValue,
        nullValue,
        undefinedValue,
        objectValue,
        arrayValue
    );

    let isEligible = purchaseAmount >= 2000;
    let eligiblePremium = isPremium && isEligible;
    let discountPercent;

    if (!isEligible) {
        discountPercent = 0;
    } else if (isPremium) {
        discountPercent = 20;
    } else {
        discountPercent = 10;
    }

    let discountAmount = purchaseAmount * discountPercent / 100;
    let finalAmount = purchaseAmount - discountAmount;
    let membershipStatus = isPremium ? "Premium Member" : "Regular Member";

    let summary =
        "Customer: " + customerName + "\n" +
        "Purchase: Rs. " + purchaseAmount + "\n" +
        "Membership: " + membershipStatus + "\n" +
        "Discount: Rs. " + discountAmount + " (" + discountPercent + "%)\n" +
        "Final Payable: Rs. " + finalAmount;

    document.getElementById("output").innerText = summary;
    alert(summary);
}
