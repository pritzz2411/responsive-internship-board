
// Internship data
const internships = [
    {
        id: "INT-101",
        title: "Frontend Intern",
        domain: "Full Stack Development",
        mode: "Remote",
        location: "India",
        skills: ["HTML", "CSS", "JavaScript"],
        openings: 3
    },
    {
        id: "INT-102",
        title: "API Engineering Intern",
        domain: "Full Stack Development",
        mode: "Hybrid",
        location: "Pune",
        skills: ["Node.js", "SQL", "Testing"],
        openings: 2
    },
    {
        id: "INT-103",
        title: "UI/UX Intern",
        domain: "UI/UX Design",
        mode: "Remote",
        location: "India",
        skills: ["Figma", "Research", "Accessibility"],
        openings: 1
    },
    {
        id: "INT-104",
        title: "Data Analyst Intern",
        domain: "Data Analytics",
        mode: "On-site",
        location: "Bengaluru",
        skills: ["Excel", "SQL", "Data Visualisation"],
        openings: 2
    },
    {
        id: "INT-105",
        title: "Security Operations Intern",
        domain: "Cybersecurity",
        mode: "Remote",
        location: "India",
        skills: ["Linux", "Logs", "Networking"],
        openings: 1
    }
];


// Get the internship container from HTML
const internshipContainer = document.getElementById(
    "internshipContainer"
);


// Function to display internship cards
function displayInternships(internshipList) {

    internshipContainer.innerHTML = "";

    internshipList.forEach(internship => {

        const card = document.createElement("article");

        card.className = "internship-card";

        card.innerHTML = `
            <p class="internship-id">${internship.id}</p>

            <h3>${internship.title}</h3>

            <p class="domain">${internship.domain}</p>

            <p>📍 ${internship.location}</p>

            <p>💼 ${internship.mode}</p>

            <p>Openings: ${internship.openings}</p>

            <div class="skills">
                ${internship.skills.map(skill =>
                    `<span class="skill-tag">${skill}</span>`
                ).join("")}
            </div>
        `;

        internshipContainer.appendChild(card);

    });
}


// Display all internships initially
displayInternships(internships);


// Get search and filter elements
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");

// Function to search and filter internships
function filterInternships() {

    // Get the user's search text
    const searchText = searchInput.value.toLowerCase().trim();

    // Get the selected domain
    const selectedDomain = domainFilter.value;

    // Filter the internship array
    const filteredInternships = internships.filter(internship => {

        // Search in title, domain and skills
        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.domain.toLowerCase().includes(searchText) ||
            internship.skills.some(skill =>
                skill.toLowerCase().includes(searchText)
            );

        // Check selected domain
        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        // Both conditions must be true
        return matchesSearch && matchesDomain;

    });

    // Display matching internships
    displayInternships(filteredInternships);
}

// Listen for search input
searchInput.addEventListener("input", filterInternships);

// Listen for domain selection
domainFilter.addEventListener("change", filterInternships);



// Handle unexpected errors
function showError(message) {
    internshipContainer.innerHTML = `
        <div class="error-state" role="alert">
            <h3>Something went wrong!</h3>
            <p>${message}</p>
            <button onclick="location.reload()">
                Try Again
            </button>
        </div>
    `;
}

// Check whether internship data is valid
function validateInternships(data) {

    if (!Array.isArray(data)) {
        throw new Error("Internship data must be an array.");
    }

    data.forEach(internship => {

        if (
            !internship.id ||
            !internship.title ||
            !internship.domain ||
            !Array.isArray(internship.skills)
        ) {
            throw new Error("Some internship records are incomplete.");
        }

    });

    return true;
}

// Initial data validation
try {
    validateInternships(internships);
    displayInternships(internships);

} catch (error) {
    showError(error.message);
}

