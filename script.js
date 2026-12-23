
const sampleProfiles = [
    {
        id: "demo1",
        name: "Rahul Sharma",
        age: 28,
        gender: "Male",
        city: "Pune",
        education: "MBA",
        occupation: "Software Engineer",
        height: "5 ft 10 in",
        about: "I enjoy technology, travelling and spending time with family."
    },
    {
        id: "demo2",
        name: "Priya Patil",
        age: 25,
        gender: "Female",
        city: "Nashik",
        education: "M.Com",
        occupation: "Accountant",
        height: "5 ft 4 in",
        about: "I am friendly, career-oriented and family-loving."
    },
    {
        id: "demo3",
        name: "Amit Deshmukh",
        age: 30,
        gender: "Male",
        city: "Mumbai",
        education: "B.Tech",
        occupation: "Business Owner",
        height: "5 ft 9 in",
        about: "I value honesty, family and personal growth."
    },
    {
        id: "demo4",
        name: "Sneha Kulkarni",
        age: 26,
        gender: "Female",
        city: "Aurangabad",
        education: "MBA",
        occupation: "Teacher",
        height: "5 ft 5 in",
        about: "I love reading, learning and exploring new places."
    }
];

let myProfile = null;
let profiles = [...sampleProfiles];
let interests = [];

const $ = id => document.getElementById(id);

function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Navigation
document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    $(page).classList.add("active");

    if (page === "home") displayFeatured();
    if (page === "search") displayProfiles();
    if (page === "interests") displayInterests();
}

// Create biodata
$("biodataForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const age = Number($("age").value);

    if (age < 18 || age > 100) {
        alert("Only adults aged 18 or above can register.");
        return;
    }

    if (!$("adultConfirm").checked) {
        alert("Please confirm that you are an adult.");
        return;
    }

    if ($("lookingFor").value !== "Any" &&
        $("lookingFor").value === $("gender").value) {
        alert("Please select a compatible partner preference.");
        return;
    }

    myProfile = {
        id: "myprofile",
        name: $("fullName").value.trim(),
        age,
        gender: $("gender").value,
        lookingFor: $("lookingFor").value,
        city: $("city").value.trim(),
        education: $("education").value.trim(),
        occupation: $("occupation").value.trim(),
        height: $("height").value.trim(),
        about: $("about").value.trim(),
        photo: $("photo").value.trim()
    };

    profiles = profiles.filter(p => p.id !== "myprofile");
    profiles.push(myProfile);

    $("profileStatus").textContent =
        "Your demo biodata has been saved successfully!";

    displayFeatured();
    displayProfiles();
});

// Create profile card
function createCard(person) {
    const image = person.photo && /^https:\/\//i.test(person.photo)
        ? person.photo
        : "https://placehold.co/500x350/f5e7ec/922c56?text=Profile";

    const alreadySent = interests.includes(person.id);

    return `
        <article class="profile-card">
            <img src="${safe(image)}" alt="Profile image"
                 onerror="this.src='https://placehold.co/500x350/f5e7ec/922c56?text=Profile'">

            <h3>${safe(person.name)}</h3>
            <p>${safe(person.age)} years · ${safe(person.city)}</p>
            <p>${safe(person.education)}</p>
            <p>${safe(person.occupation)}</p>

            <div class="details">
                <p><b>Gender:</b> ${safe(person.gender)}</p>
                <p><b>Height:</b> ${safe(person.height || "Not provided")}</p>
                <p><b>About:</b> ${safe(person.about)}</p>
            </div>

            <button onclick="sendInterest('${safe(person.id)}')"
                ${alreadySent ? "disabled" : ""}>
                ${alreadySent ? "Interest Sent" : "Send Interest"}
            </button>
        </article>
    `;
}

// Featured profiles
function displayFeatured() {
    const list = profiles.filter(p => p.id !== "myprofile");
    $("featuredProfiles").innerHTML =
        list.slice(0, 4).map(createCard).join("");
}

// Search profiles
function displayProfiles() {
    const query = $("searchName").value.trim().toLowerCase();
    const gender = $("genderFilter").value;
    const min = Number($("minAge").value) || 18;
    const max = Number($("maxAge").value) || 100;

    const filtered = profiles.filter(person => {
        if (person.id === "myprofile") return false;

        if (myProfile) {
            if (person.gender !== myProfile.lookingFor &&
                myProfile.lookingFor !== "Any") return false;

            if (myProfile.gender !== person.lookingFor &&
                person.lookingFor !== "Any") return false;
        }

        const matchesSearch =
            person.name.toLowerCase().includes(query) ||
            person.city.toLowerCase().includes(query);

        const matchesGender = !gender || person.gender === gender;
        const matchesAge = person.age >= min && person.age <= max;

        return matchesSearch && matchesGender && matchesAge;
    });

    $("allProfiles").innerHTML = filtered.length
        ? filtered.map(createCard).join("")
        : "<p>No matching profiles found.</p>";
}

// Search filters
["searchName", "genderFilter", "minAge", "maxAge"].forEach(id => {
    $(id).addEventListener("input", displayProfiles);
    $(id).addEventListener("change", displayProfiles);
});

// Send demo interest
function sendInterest(id) {
    if (!myProfile) {
        alert("Please create your biodata first.");
        showPage("profile");
        return;
    }

    if (id === myProfile.id) return;

    if (!interests.includes(id)) {
        interests.push(id);
        alert("Your demo interest has been recorded!");
        displayProfiles();
    }
}

// Show interests
function displayInterests() {
    if (interests.length === 0) {
        $("interestList").innerHTML =
            "<p>You have not sent any interests yet.</p>";
        return;
    }

    $("interestList").innerHTML = interests.map(id => {
        const person = profiles.find(p => p.id === id);
        if (!person) return "";

        return `
            <div class="interest-item">
                <h3>${safe(person.name)}</h3>
                <p>${safe(person.age)} years · ${safe(person.city)}</p>
                <p>Demo interest sent</p>
            </div>
        `;
    }).join("");
}

// Initial display
displayFeatured();
