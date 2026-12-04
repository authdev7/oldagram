import posts from './posts.js';

const postsContainer = document.querySelector(".posts");

for (const post of posts) {
    const postContainer = document.createElement("article");
    const name = document.createElement("h2");
    const username = document.createElement("p");
    const location = document.createElement("address");
    const avatar = document.createElement("img");
    const postImage = document.createElement("img");
    const comment = document.createElement("p");
    const likes = document.createElement("p");
    const userInfoContainer = document.createElement("div");

    name.textContent = post.name;
    username.textContent = post.username;
    location.textContent = post.location;
    avatar.src = post.avatar;
    postImage.src = post.post;
    comment.textContent = post.comment;
    likes.textContent = post.likes;

    avatar.classList.add("avatar");
    postImage.classList.add("post-img")
    userInfoContainer.classList.add("user-info-container")

    userInfoContainer.append(avatar, name, location);
    postContainer.append( userInfoContainer, postImage,  likes, username, comment);
    postsContainer.appendChild(postContainer);
}