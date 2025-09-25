const button = document.getElementById("runButton");
const resultDiv = document.getElementById("result");

button.addEventListener("click", () => {
    const input = prompt("Enter a whole number, let's see if it's prime:");
    const num = parseInt(input);

    if (isNaN(num)) {
        resultDiv.innerHTML = "Oops! That's not a number. Try again!";
        resultDiv.style.color = "red";
        return;
    }

    if (num <= 1) {
        resultDiv.innerHTML = num + " is NOT prime (prime numbers are > 1)";
        return;
    }

    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        resultDiv.innerHTML = num + " 🎉 Woohoo! It's a PRIME number!";
        resultDiv.style.color = "#28a745";
    } else {
        resultDiv.innerHTML = num + " 😢 Nope, not a prime number.";
        resultDiv.style.color = "#ff4500";
    }
});
