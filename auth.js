
const SUPABASE_URL = "https://dwlmlwbsqggpenyfqkcb.supabase.co";
const SUPABASE_KEY = "sb_publishable_OpXUWGTgrZJAdogpoz_SNw_YJ85zYtg";

// Közös Supabase-kliens
const authSupabase = window.techcoreSupabase ||
    window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

window.techcoreSupabase = authSupabase;

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("authModal");
    const openButton = document.getElementById("openAuthModal");
    const closeButton = document.getElementById("closeAuthModal");
    const form = document.getElementById("authForm");
    const emailInput = document.getElementById("authEmail");
    const passwordInput = document.getElementById("authPassword");
    const submitButton = document.getElementById("authSubmit");
    const modeToggle = document.getElementById("authModeToggle");
    const message = document.getElementById("authMessage");
    const modalContent = document.querySelector(".auth-modal-content");

    if (!modal || !openButton || !form || !modalContent) return;

    let isRegisterMode = false;
    let currentUser = null;

    // Fiókadatok és kijelentkezés felülete
    const accountPanel = document.createElement("div");
    accountPanel.id = "authAccountPanel";
    accountPanel.hidden = true;

    const accountEmail = document.createElement("p");
    accountEmail.id = "authAccountEmail";

    const logoutButton = document.createElement("button");
    logoutButton.type = "button";
    logoutButton.id = "authLogoutButton";
    logoutButton.className = "auth-submit-button";

    accountPanel.append(accountEmail, logoutButton);
    form.after(accountPanel);

    function getLanguage() {
        return document.documentElement.lang === "en" ? "en" : "hu";
    }

    function translate(hu, en) {
        return getLanguage() === "hu" ? hu : en;
    }

    function showMessage(text, isError = false) {
        if (!message) return;

        message.textContent = text;
        message.style.color = isError ? "#ff6464" : "#55d98b";
    }

    function updateLanguage() {
        const lang = getLanguage();

        openButton.textContent = currentUser
            ? (lang === "hu" ? "Fiókom" : "My Account")
            : (lang === "hu" ? "Bejelentkezés" : "Login");

        submitButton.textContent = isRegisterMode
            ? (lang === "hu" ? "Regisztráció" : "Sign up")
            : (lang === "hu" ? "Bejelentkezés" : "Log in");

        modeToggle.textContent = isRegisterMode
            ? (lang === "hu"
                ? "Van már fiókod? Bejelentkezés"
                : "Already have an account? Log in")
            : (lang === "hu"
                ? "Nincs még fiókod? Regisztráció"
                : "Don't have an account? Sign up");

        logoutButton.textContent = lang === "hu"
            ? "Kijelentkezés"
            : "Log out";

        accountEmail.textContent = currentUser
            ? (lang === "hu"
                ? "Bejelentkezve: " + currentUser.email
                : "Logged in as: " + currentUser.email)
            : "";
    }

    function openModal() {
        modal.hidden = false;
        document.body.style.overflow = "hidden";

        if (currentUser) {
            logoutButton.focus();
        } else {
            emailInput.focus();
        }
    }

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    function updateMode() {
        submitButton.textContent = isRegisterMode
            ? translate("Regisztráció", "Sign up")
            : translate("Bejelentkezés", "Log in");

        modeToggle.textContent = isRegisterMode
            ? translate(
                "Van már fiókod? Bejelentkezés",
                "Already have an account? Log in"
            )
            : translate(
                "Nincs még fiókod? Regisztráció",
                "Don't have an account? Sign up"
            );

        passwordInput.autocomplete = isRegisterMode
            ? "new-password"
            : "current-password";

        showMessage("");
    }

    function updateAccountView(user) {
        currentUser = user;

        if (user) {
            form.hidden = true;
            modeToggle.hidden = true;
            accountPanel.hidden = false;
        } else {
            form.hidden = false;
            modeToggle.hidden = false;
            accountPanel.hidden = true;
        }

        updateLanguage();
    }

    openButton.addEventListener("click", openModal);

    closeButton?.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });

    modeToggle.addEventListener("click", () => {
        isRegisterMode = !isRegisterMode;
        updateMode();
    });

    // Regisztráció és bejelentkezés
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        submitButton.disabled = true;

        showMessage(translate("Feldolgozás...", "Processing..."));

        try {
            if (isRegisterMode) {
                const { error } = await authSupabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: "https://techcorepc.eu/"
                    }
                });

                if (error) throw error;

                showMessage(
                    translate(
                        "Sikeres regisztráció! Ellenőrizd az e-mailjeidet.",
                        "Registration successful! Check your email."
                    )
                );
            } else {
                const { error } = await authSupabase.auth.signInWithPassword({
                    email,
                    password
                });

                if (error) throw error;

                showMessage(
                    translate(
                        "Sikeres bejelentkezés!",
                        "Successfully logged in!"
                    )
                );

                setTimeout(closeModal, 1000);
            }
        } catch (error) {
            showMessage(error.message || translate(
                "Hiba történt.",
                "Something went wrong."
            ), true);
        } finally {
            submitButton.disabled = false;
        }
    });

    // Kijelentkezés
    logoutButton.addEventListener("click", async () => {
        logoutButton.disabled = true;

        try {
            const { error } = await authSupabase.auth.signOut();

            if (error) throw error;

            showMessage(
                translate("Sikeresen kijelentkeztél.", "Successfully logged out!")
            );

            closeModal();
        } catch (error) {
            showMessage(error.message, true);
        } finally {
            logoutButton.disabled = false;
        }
    });

    // Bejelentkezési állapot figyelése
    authSupabase.auth.onAuthStateChange((event, session) => {
        updateAccountView(session?.user || null);
    });

    // Kezdeti bejelentkezési állapot
    authSupabase.auth.getSession().then(({ data, error }) => {
        if (error) {
            console.error("Auth session error:", error);
            return;
        }

        updateAccountView(data.session?.user || null);
    });

    // Nyelvváltás követése
    document.getElementById("languageButton")?.addEventListener(
        "click",
        updateLanguage
    );

    updateMode();
    updateLanguage();
});
