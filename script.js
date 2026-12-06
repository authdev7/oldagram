import posts from './posts.js';

const postsContainer = document.querySelector(".posts");


function toggleLike(heartIcon, likes, likesPara) {
    heartIcon.classList.contains("liked") ? likesPara.textContent = likes + " likes" : likesPara.textContent = likes + 1 + " likes"
    heartIcon.classList.toggle("liked");
    heartIcon.classList.toggle("fa-regular");
    heartIcon.classList.toggle("fa-solid");

}

for (const post of posts) {
    const postContainer = document.createElement("article");
    const name = document.createElement("h2");
    const username = document.createElement("span");
    const location = document.createElement("address");
    const avatar = document.createElement("img");
    const postImage = document.createElement("img");
    const comment = document.createElement("p");
    const likes = document.createElement("p");
    const heartIcon = document.createElement("i");
    const commentIcon = document.createElement("i");
    const shareIcon = document.createElement("i");
    const userInfoContainer = document.createElement("div");

    name.textContent = post.name;
    username.textContent = post.username;
    location.textContent = post.location;
    avatar.src = post.avatar;
    postImage.src = post.post;
    likes.textContent = post.likes + " likes";

    avatar.classList.add("avatar");
    postImage.classList.add("post-img");
    userInfoContainer.classList.add("user-info-container");
    postContainer.classList.add("post");
    heartIcon.classList.add("heart");
    commentIcon.classList.add("comment");
    shareIcon.classList.add("share");
    heartIcon.classList.add("fa-regular", "fa-heart");
    commentIcon.classList.add("fa-regular", "fa-comment");
    shareIcon.classList.add("fa-regular", "fa-paper-plane");
    likes.classList.add("likes");
    comment.classList.add("comment-text");
    username.classList.add("username");

    userInfoContainer.append(avatar, name, location);
    comment.append(username, post.comment);
    postContainer.append(userInfoContainer, postImage, heartIcon, commentIcon, shareIcon, likes, comment);
    postsContainer.appendChild(postContainer);

    heartIcon.addEventListener("click", () => toggleLike(heartIcon, post.likes, likes));
    postImage.addEventListener("dblclick", () => toggleLike(heartIcon, post.likes, likes));
}

