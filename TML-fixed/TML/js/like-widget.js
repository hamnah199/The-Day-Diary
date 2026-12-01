(() => {
const SUPABASE_URL = "https://jsdnmyzgsuydssloczpc.supabase.co";

  const SUPABASE_KEY = "sb_publishable_4Dq3OPhSFEgesT5quwWBTg_QAh6aYWA";

  const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  let visitorId = localStorage.getItem("tdd_visitor_id");

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem("tdd_visitor_id", visitorId);
  }

  const widget = document.createElement("div");
  widget.id = "tdd-like-widget";

  widget.innerHTML = `
    <button id="tdd-like-button" aria-label="Like The Day Diary">
      <span class="tdd-heart">♡</span>
    </button>
    <span id="tdd-like-count">...</span>
  `;

  document.body.appendChild(widget);

  const button = document.getElementById("tdd-like-button");
  const heart = widget.querySelector(".tdd-heart");
  const countDisplay = document.getElementById("tdd-like-count");

  let liked = false;
async function loadLikes() {
  const { count, error } = await db
    .from("website_likes")
    .select("*", { count: "exact", head: true });

  if (!error) {
    countDisplay.textContent = count ?? 0;
  }

  const { data } = await db
    .from("website_likes")
    .select("visitor_id")
    .eq("visitor_id", visitorId)
    .maybeSingle();

  if (data) {
    liked = true;
    button.classList.add("liked");
    heart.textContent = "♥";
  }
}

  button.addEventListener("click", async () => {
    if (liked) return;

    button.disabled = true;

    const { error } = await db
      .from("website_likes")
      .insert({ visitor_id: visitorId });

    if (!error) {
      liked = true;
      button.classList.add("liked");
      heart.textContent = "♥";
      heart.classList.add("heart-pop");

      const current = Number(countDisplay.textContent) || 0;
      countDisplay.textContent = current + 1;

      setTimeout(() => {
        heart.classList.remove("heart-pop");
      }, 400);

    } else if (error.code === "23505") {
      liked = true;
      button.classList.add("liked");
      heart.textContent = "♥";
    }

    button.disabled = false;
  });

  loadLikes();

})();