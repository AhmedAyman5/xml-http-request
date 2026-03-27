//Users
function getAllUsers() {
  let api = "https://jsonplaceholder.typicode.com/users";

  let request = new XMLHttpRequest();
  request.addEventListener("load", () => {
    if (request.status >= 200 && request.status < 300) {
      let usersArray = JSON.parse(request.responseText);
      displayUsers(usersArray);
    } else {
      console.error("Error: " + request.status);
    }
  });

  request.open("GET", api, true);
  request.send();
}

function displayUsers(users) {
  let allUsers = document.createDocumentFragment();

  users.forEach((user) => {
    let container = document.createElement("div");
    container.classList.add("user");
    container.id = user.id;

    let name = document.createElement("h3");
    name.append(user.name);

    let email = document.createElement("h5");
    email.append(user.email);

    container.append(name, email);

    allUsers.appendChild(container);
  });

  document.querySelector("aside").appendChild(allUsers);
}

getAllUsers();

// ====================================================================
//Posts
let usersContainer = document.querySelector("aside");
usersContainer.addEventListener("click", (event) => {
  let clickedUser = event.target.closest(".user");

  if (!clickedUser) return;

  let activeNow = usersContainer.querySelector(".active");
  if (activeNow) {
    activeNow.classList.remove("active");
  }

  clickedUser.classList.add("active");
  getUserPosts(clickedUser.id);
});

function getUserPosts(userId) {
  let api = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

  let request = new XMLHttpRequest();
  request.addEventListener("load", () => {
    if (request.status >= 200 && request.status < 300) {
      let postsArray = JSON.parse(request.responseText);
      displayUserPosts(postsArray);
    } else {
      console.error("Error: " + request.status);
    }
  });

  request.open("GET", api, true);
  request.send();
}

function displayUserPosts(posts) {
  let allPosts = document.createDocumentFragment();

  posts.forEach((post) => {
    let container = document.createElement("div");
    container.classList.add("post");
    container.id = post.id;

    let title = document.createElement("h3");
    title.append(post.title);

    let body = document.createElement("p");
    body.append(post.body);

    container.append(title, document.createElement("hr"), body);

    allPosts.appendChild(container);
  });

  let main = document.querySelector("main");
  main.replaceChildren();
  main.appendChild(allPosts);
}
