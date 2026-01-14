// Gas Station Application

let diesel = 22.25;
let gasoline = 20.50;
let lpg = 11.10;

const newLine = "\r\n";
const fuelText = `1-Diesel: ${diesel} ${newLine}2-Gasoline: ${gasoline} ${newLine}3-LPG: ${lpg}${newLine}Select fuel type (1, 2, 3):`;
let fuelType = prompt(fuelText);

if (fuelType === null) {
    alert("Transaction cancelled.");
} else if (fuelType.trim() === "" || isNaN(fuelType) || (fuelType < 1 || fuelType > 3) || parseFloat(fuelType) % 1 !== 0) {
    alert("You selected an invalid fuel type.");
} else {
    fuelType = Number(fuelType);
    let fuelLiters = prompt("Enter fuel liters to load:");
    if (fuelLiters === null) {
        alert("Transaction cancelled.");
    } else if(fuelLiters.trim() === "" || isNaN(fuelLiters) || fuelLiters <= 0) {
        alert("You entered an invalid fuel amount.")
    } else {
        fuelLiters = Number(fuelLiters);
        let balance = prompt("Enter your balance:");
        if (balance === null) {
            alert("Transaction cancelled.");
        } else if(balance.trim() === "" || isNaN(balance) || balance < 0) {
            alert("You entered an invalid balance.");
        } else {
            balance = Number(balance);
            let payableAmount;
            if (fuelType === 1) {
                payableAmount = diesel * fuelLiters;
                if (payableAmount <= balance) {
                    balance -= payableAmount;
                    alert("Fuel loading complete. Remaining balance : " + (balance));
                } else {
                    alert("Insufficient balance." + " Payable amount: " + payableAmount + " and remaining balance: " + balance);
                }
            } else if(fuelType === 2) {
                payableAmount = gasoline * fuelLiters;
                if (payableAmount <= balance) {
                    balance -= payableAmount;
                    alert("Fuel loading complete. Remaining balance : " + (balance));
                } else {
                    alert("Insufficient balance." + " Payable amount: " + payableAmount + " and remaining balance: " + balance);
                }
            } else if(fuelType === 3) {
                payableAmount = lpg * fuelLiters;
                if (payableAmount <= balance) {
                    balance -= payableAmount;
                    alert("Fuel loading complete. Remaining balance : " + (balance));
                } else {
                    alert("Insufficient balance." + " Payable amount: " + payableAmount + " and remaining balance: " + balance);
                }
            }
        }
    }
}