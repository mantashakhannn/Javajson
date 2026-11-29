
// Counter App

let count = 0;

function increment() {
    count++;
    document.getElementById("count").innerText = count;
}

function decrement() {
    count--;
    document.getElementById("count").innerText = count;
}

function reset() {
    count = 0;
    document.getElementById("count").innerText = count;
}


// Fetch Data From Local JSON File

function fetchLocalData() {

    fetch("data.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("localData").innerHTML =
        "<h3>" + data.name + "</h3>" +
        "<p>Age: " + data.age + "</p>" +
        "<p>Course: " + data.course + "</p>";

    })
    .catch(error => {
        document.getElementById("localData").innerText =
        "Error loading local data";
    });

}


// Fetch Data From JSONPlaceholder API

function fetchAPI() {

    fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(response => response.json())
    .then(data => {

        document.getElementById("apiData").innerHTML =
        "<h3>" + data.title + "</h3>" +
        "<p>" + data.body + "</p>";

    })
    .catch(error => {
        document.getElementById("apiData").innerText =
        "Error loading API data";
    });

}
