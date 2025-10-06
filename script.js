console.log("Script loaded successfully.");
const outputDiv = document.getElementById("output");
const fetchButton = document.getElementById("fetchButton");

// Function to display data in a table
function displayTable(title, data, keys) {
  let html = `<h2>${title}</h2>`;
  html += "<table><thead><tr>";
  keys.forEach((key) => (html += `<th>${key}</th>`));
  html += "</tr></thead><tbody>";
  data.forEach((item) => {
    html += "<tr>";
    keys.forEach((key) => (html += `<td>${item[key]}</td>`));
    html += "</tr>";
  });
  html += "</tbody></table>";
  outputDiv.innerHTML += html;
}

// API functions returning promises with simulated delay
function PromiseAPI1() {
  return new Promise((resolve) => {
    setTimeout(async () => {
      const res = await fetch("https://dummyjson.com/posts");
      const data = await res.json();
      displayTable("Posts", data.posts, ["id", "title", "body"]);
      resolve();
    }, 1000);
  });
}

function PromiseAPI2() {
  return new Promise((resolve) => {
    setTimeout(async () => {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      displayTable("Products", data.products, ["id", "title", "price"]);
      resolve();
    }, 2000);
  });
}

function PromiseAPI3() {
  return new Promise((resolve) => {
    setTimeout(async () => {
      const res = await fetch("https://dummyjson.com/todos");
      const data = await res.json();
      displayTable("Todos", data.todos, ["id", "todo", "completed"]);
      resolve();
    }, 3000);
  });
}

// Function to handle the promise chain
async function fetchAllData() {
  await PromiseAPI1();
  await PromiseAPI2();
  await PromiseAPI3();
}

// Button click event
fetchButton.addEventListener("click", fetchAllData);
