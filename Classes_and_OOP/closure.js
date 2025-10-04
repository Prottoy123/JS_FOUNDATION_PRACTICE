function likeButton() {
  let likes = 0;

  return function () {
    likes++;
    console.log("Likes:", likes);
  };
}

const like = likeButton();

like(); // Likes: 1
like(); // Likes: 2
like(); // Likes: 3

// //Each time someone clicks, the counter increases — and it remembers the old value because of closure.
