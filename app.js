fetch("/api/score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guess: guess })
})
.then(res => res.json())
.then(data => displayResult(guess, data.result));
