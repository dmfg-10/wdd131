
let numReviews = Number(localStorage.getItem("numReviews")) || 0;

numReviews++;

localStorage.setItem("numReviews", numReviews);

document.querySelector("#review-count").textContent = numReviews;
