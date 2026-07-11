function convert(){

    let amount = document.getElementById("amount").value;

    let from = document.getElementById("fromCurrency").value;

    let to = document.getElementById("toCurrency").value;

    let usd = amount / from;

    let converted = usd * to;

    document.getElementById("result").innerHTML =
    `${amount} = ${converted.toFixed(2)}`;
}