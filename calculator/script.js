function calculateFactorial() {
    let num = document.getElementById("number").value;
    let resultDiv = document.getElementById("result");

    if (num === "" || num < 0) {
        resultDiv.innerHTML = "Please enter a valid positive number";
        return;
    }

    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact *= i;
    }

    resultDiv.innerHTML = "Factorial of " + num + " is: " + fact;
}