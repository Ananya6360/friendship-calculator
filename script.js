const yourName = document.getElementById("yourName");
const friendName = document.getElementById("friendName");
const button = document.getElementById("calculateBtn");
const result = document.getElementById("result");

button.addEventListener("click", function () {

    let name1 = yourName.value;
    let name2 = friendName.value;

    if (name1 === "" || name2 === "") {
        result.innerHTML = "⚠️ Please enter both names!";
        return;
    }

    let fullName = name1 + name2;

    let total = 0;

    for (let i = 0; i < fullName.length; i++) {
        total = total + fullName.charCodeAt(i);
    }

    let percentage = (total % 30) + 70;

    result.innerHTML = "🔍 Calculating Friendship...";

setTimeout(function () {

    let count = 0;

    let animation = setInterval(function () {

        result.innerHTML = "❤️ Friendship: " + count + "%";

        if (count >= percentage) {
            clearInterval(animation);
        }

        count++;

    }, 30);

}, 2000);});