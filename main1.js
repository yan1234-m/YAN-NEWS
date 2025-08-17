const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = emailInput.value; // ✅ lowercase .value

    if (email.includes("@")) { // ✅ .includes instead of .include
        message.textContent = "Email is valid";

        // ✅ Correct localStorage usage
        localStorage.setItem("storedEmail", email);
    } else {
        message.textContent = "Please enter a valid email.";
    }
});



// Example news data
const news = [
  { title: "Rayon Sports Signs New Player", content: "Ndzila joins Rayon Sports..." },
  { title: "APR FC Prepares for CAF Games", content: "APR is training hard..." }
];

// Store news in localStorage
localStorage.setItem("yannws", JSON.stringify(news));

// Retrieve news
const storedNews = JSON.parse(localStorage.getItem("yannws")) || [];

// Display news
storedNews.forEach(item => {
  console.log(item.title + ": " + item.content);
});
