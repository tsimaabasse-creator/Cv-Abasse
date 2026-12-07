
// ==========================================
// 1. NAVIGATION ENTRE LES RUBRIQUES
// ==========================================

const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".content");

function showSection(sectionId) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    navButtons.forEach(button => {
        button.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (!selectedSection) return;

    selectedSection.classList.add("active");

    const selectedButton = document.querySelector(
        `.nav-btn[data-section="${sectionId}"]`
    );

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    // Lancer les animations des compétences
    if (sectionId === "competences") {
        animateSkills();
    }

    // Préparer le formulaire d'administration
    if (sectionId === "admin") {
        fillAdminForm();
    }
}

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.section);
    });
});


// ==========================================
// 2. MODE SOMBRE ET MODE CLAIR
// ==========================================

const themeToggle = document.getElementById("themeToggle");

function updateThemeIcon() {

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

// Restaurer le thème choisi
if (localStorage.getItem("cvTheme") === "dark") {
    document.body.classList.add("dark");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("cvTheme", theme);

    updateThemeIcon();
});


// ==========================================
// 3. ANIMATION DES COMPETENCES
// ==========================================

function animateSkills() {

    const bars = document.querySelectorAll(".bar span");

    bars.forEach(bar => {

        const width = bar.dataset.width;

        bar.style.width = "0";

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                bar.style.width = width;
            });
        });

    });
}


// ==========================================
// 4. ANIMATION DU TEXTE
// ==========================================

const typingText = document.getElementById("typingText");

const phrases = [
    "Étudiant en informatique",
    "Passionné de technologie",
    "Développeur Web débutant",
    "Toujours prêt à apprendre"
];

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentPhrase = phrases[phraseIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentPhrase.substring(0, characterIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentPhrase.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        phraseIndex = (phraseIndex + 1) % phrases.length;

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ==========================================
// 5. DONNEES DU CV
// ==========================================

const defaultData = {

    name: "TSIMAGNOVA ABDOU ABASSE",

    job: "Étudiant en Informatique",

    description:
        "Je suis un étudiant en informatique, motivé, dynamique et passionné par les nouvelles technologies. Je possède un bon sens de la communication, une capacité d'adaptation et un esprit d'équipe.",

    phone: "+261 38 30 319 47/ +261 37 48 971 40",

    email: "Tsimaabasse@gmail.com",

    address: "Lot VS 52 JOA à Avaratr'Ankatso_Ambolokandrina",

    facebook: "https://facebook.com/Nova Malicke/",

    linkedin: "https://linkedin.com/",

    github: "https://github.com/",

    photo: "cv/photo.jpg.jpg"
};


// ==========================================
// 6. CHARGEMENT ET AFFICHAGE DES DONNEES
// ==========================================

function getCVData() {

    try {

        const saved = localStorage.getItem("cvData");

        return saved
            ? { ...defaultData, ...JSON.parse(saved) }
            : { ...defaultData };

    } catch (error) {

        console.error("Erreur de lecture :", error);

        return { ...defaultData };
    }
}


function displayCV() {

    const data = getCVData();

    document.getElementById("name").textContent = data.name;

    document.getElementById("job").textContent = data.job;

    document.getElementById("description").textContent =
        data.description;

    document.getElementById("phone").textContent = data.phone;

    document.getElementById("email").textContent = data.email;

    document.getElementById("address").textContent = data.address;

    document.getElementById("facebook").href = data.facebook;

    document.getElementById("linkedin").href = data.linkedin;

    document.getElementById("github").href = data.github;

    document.getElementById("profilePhoto").src = data.photo;

}


// ==========================================
// 7. INTERFACE ADMINISTRATION
// ==========================================

function fillAdminForm() {

    const data = getCVData();

    document.getElementById("editName").value = data.name;

    document.getElementById("editJob").value = data.job;

    document.getElementById("editDescription").value =
        data.description;

    document.getElementById("editPhone").value = data.phone;

    document.getElementById("editEmail").value = data.email;

    document.getElementById("editAddress").value = data.address;

    document.getElementById("editFacebook").value = data.facebook;

    document.getElementById("editLinkedin").value = data.linkedin;

    document.getElementById("editGithub").value = data.github;

}


// ==========================================
// 8. ENREGISTRER LES MODIFICATIONS
// ==========================================

const adminForm = document.getElementById("adminForm");

const editPhoto = document.getElementById("editPhoto");

adminForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const status = document.getElementById("adminStatus");

    const data = {

        name: document.getElementById("editName").value.trim(),

        job: document.getElementById("editJob").value.trim(),

        description:
            document.getElementById("editDescription").value.trim(),

        phone: document.getElementById("editPhone").value.trim(),

        email: document.getElementById("editEmail").value.trim(),

        address: document.getElementById("editAddress").value.trim(),

        facebook: document.getElementById("editFacebook").value.trim(),

        linkedin: document.getElementById("editLinkedin").value.trim(),

        github: document.getElementById("editGithub").value.trim(),

        photo: getCVData().photo
    };

    // Vérifier les liens des réseaux sociaux
    const links = ["facebook", "linkedin", "github"];

    for (const key of links) {

        try {

            const url = new URL(data[key]);

            if (!["http:", "https:"].includes(url.protocol)) {
                throw new Error("Lien invalide");
            }

        } catch {

            status.textContent =
                "Erreur : vérifie le lien " + key + ".";

            return;
        }
    }

    // Ajouter une nouvelle photo si elle existe
    if (editPhoto.files.length > 0) {

        const file = editPhoto.files[0];

        if (!file.type.startsWith("image/")) {

            status.textContent = "Veuillez choisir une image valide.";

            return;
        }

        if (file.size > 1024 * 1024) {

            status.textContent =
                "La photo doit faire moins de 1 Mo.";

            return;
        }

        data.photo = await new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = () => resolve(reader.result);

            reader.onerror = reject;

            reader.readAsDataURL(file);
        });
    }

    try {

        localStorage.setItem("cvData", JSON.stringify(data));

        displayCV();

        status.textContent =
            "Modifications enregistrées avec succès !";

        editPhoto.value = "";

    } catch (error) {

        status.textContent =
            "Erreur de sauvegarde. Vérifie l'espace disponible.";
    }

});


// ==========================================
// 9. REINITIALISER LE CV
// ==========================================

document.getElementById("resetData").addEventListener("click", () => {

    const confirmation = confirm(
        "Veux-tu vraiment réinitialiser les informations du CV ?"
    );

    if (!confirmation) return;

    localStorage.removeItem("cvData");

    displayCV();

    fillAdminForm();

    document.getElementById("adminStatus").textContent =
        "Les informations initiales ont été restaurées.";

});


// ==========================================
// 10. FORMULAIRE DE CONTACT
// ==========================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();

    const email = document.getElementById("senderEmail").value.trim();

    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("formStatus");

    const recipient = getCVData().email;

    if (!name || !email || !message) {

        status.textContent = "Veuillez remplir tous les champs.";

        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        status.textContent = "Adresse email invalide.";

        return;
    }

    if (!recipient || !recipient.includes("@")) {

        status.textContent =
            "Configure d'abord ton adresse email dans Administration.";

        return;
    }

    const subject = encodeURIComponent(
        "Message depuis ton CV - " + name
    );

    const body = encodeURIComponent(
        "Nom : " + name +
        "\nEmail : " + email +
        "\n\nMessage :\n" + message
    );

    const mailto =
        "mailto:" + recipient +
        "?subject=" + subject +
        "&body=" + body;

    status.textContent =
        "Ouverture de ton application email...";

    window.location.href = mailto;

});


// ==========================================
// 11. TELECHARGEMENT PDF
// ==========================================

document.getElementById("downloadPDF").addEventListener("click", () => {

    // Ouvrir la rubrique profil
    showSection("profil");

    // Préparer les barres pour l'impression
    document.querySelectorAll(".bar span").forEach(bar => {

        bar.style.width = bar.dataset.width;

    });

    // Ouvrir la fenêtre d'impression
    setTimeout(() => {

        window.print();

    }, 500);

});


// ==========================================
// 12. INITIALISATION
// ==========================================

displayCV();

fillAdminForm();

animateSkills();

console.log("CV interactif chargé avec succès !");
