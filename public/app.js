async function loadVotes() {
  const response = await fetch("/api/votes");
  const votes = await response.json();
  document.querySelector("#cats-count").textContent = votes.cats;
  document.querySelector("#dogs-count").textContent = votes.dogs;
}

async function vote(choice) {
  const response = await fetch("/api/vote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ choice })
  });

  if (!response.ok) {
    document.querySelector("#message").textContent = "Vote could not be submitted.";
    return;
  }

  const votes = await response.json();
  document.querySelector("#cats-count").textContent = votes.cats;
  document.querySelector("#dogs-count").textContent = votes.dogs;
  document.querySelector("#message").textContent = `Thanks for voting for ${choice}!`;
}

document.querySelector("#cats").addEventListener("click", () => vote("cats"));
document.querySelector("#dogs").addEventListener("click", () => vote("dogs"));

loadVotes();
