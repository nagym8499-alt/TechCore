
const SUPABASE_URL = "https://dwlmlwbsqggpenyfqkcb.supabase.co";
const SUPABASE_KEY = "sb_publishable_OpXUWGTgrZJAdogpoz_SNw_YJ85zYtg";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
function reviewText(hu, en) {
    return document.documentElement.lang === "en" ? en : hu;
}
// Vélemények betöltése
async function loadReviews() {
    const container = document.getElementById("reviewsList");
    if (!container) return;
    const articleSlug = document.querySelector(".reviews-section").dataset.articleSlug;
    container.textContent = reviewText(
        "Vélemények betöltése...",
        "Loading reviews..."
    );
    const { data, error } = await supabaseClient
        .from("reviews")
        .select("*")
        .eq("article_slug", articleSlug)
        .order("created_at", { ascending: false });

    if (error) {
        container.textContent = reviewText(
            "Nem sikerült betölteni a véleményeket.",
            "Failed to load reviews."
        );
        console.error(error);
        return;
    }

    container.replaceChildren();

    const summary = document.getElementById("reviewSummary");

    if (summary) {
    const total = data.length;

    const average = total > 0
        ? data.reduce((sum, review) => sum + review.rating, 0) / total
        : 0;

    const roundedAverage = average.toFixed(1);

    const fullStars = Math.round(average);

    const starDisplay =
        "★".repeat(fullStars) +
        "☆".repeat(5 - fullStars);

    summary.replaceChildren();

    const score = document.createElement("strong");
    score.className = "review-average";
    score.textContent = total > 0
        ? `${roundedAverage}/5`
        : "–/5";

    const stars = document.createElement("span");
    stars.className = "review-summary-stars";
    stars.textContent = starDisplay;

    const count = document.createElement("p");
    count.textContent = reviewText(
        `${total} értékelés alapján`,
        `Based on ${total} reviews`
    );

    summary.append(score, stars, count);
}

    if (data.length === 0) {
        container.textContent = "Még nincs vélemény. Légy te az első!";
        return;
    }

    data.forEach(review => {
        const card = document.createElement("article");
        card.className = "review-card";

        const heading = document.createElement("h3");
        heading.textContent = review.nickname;

        const stars = document.createElement("p");
        stars.className = "review-stars";
        stars.textContent = "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        const date = document.createElement("small");
        date.textContent = new Date(review.created_at).toLocaleDateString();

        card.append(heading, stars, comment, date);
        container.appendChild(card);
    });
}

// Új vélemény beküldése
async function submitReview(event) {
    event.preventDefault();
    const articleSlug = document.querySelector(".reviews-section").dataset.articleSlug;
    const nickname = document.getElementById("reviewNickname").value.trim();
    const rating = Number(document.getElementById("reviewRating").value);
    const comment = document.getElementById("reviewComment").value.trim();
    const message = document.getElementById("reviewMessage");
    const button = document.getElementById("reviewSubmit");

    if (nickname.length < 2 || nickname.length > 30) {
        message.textContent = "A becenév 2–30 karakter legyen.";
        return;
    }

    if (comment.length < 5 || comment.length > 2000) {
        message.textContent = "A vélemény 5–2000 karakter legyen.";
        return;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        message.textContent = "Válassz 1 és 5 közötti értékelést.";
        return;
    }

    button.disabled = true;
    message.textContent = "Vélemény küldése...";

    const { error } = await supabaseClient
        .from("reviews")
        .insert([{
            article_slug: articleSlug,
            nickname,
            rating,
            comment
        }]);

    button.disabled = false;

    if (error) {
        console.error(error);
        message.textContent = "Nem sikerült elküldeni. Próbáld újra!";
        return;
    }

    document.getElementById("reviewForm").reset();
    message.textContent = "Köszönjük a véleményed!";
    await loadReviews();
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("reviewForm");

    if (form) {
        form.addEventListener("submit", submitReview);
        loadReviews();
    }
});
