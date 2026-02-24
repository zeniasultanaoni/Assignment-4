const jobs = [
  {
    id: 1,
    companyName: "Google",
    position: "Frontend Developer",
    location: "Dhaka",
    type: "Full-Time",
    salary: "৳75,000",
    description: "Build modern web interfaces using React.",
    status: "all",
  },
  {
    id: 2,
    companyName: "Microsoft",
    position: "Backend Engineer",
    location: "Remote",
    type: "Full-Time",
    salary: "৳95,000",
    description: "Develop scalable APIs using Node.js.",
    status: "all",
  },
  {
    id: 3,
    companyName: "Pathao",
    position: "UI Designer",
    location: "Dhaka",
    type: "Contract",
    salary: "৳50,000",
    description: "Design mobile app interfaces.",
    status: "all",
  },
  {
    id: 4,
    companyName: "bKash",
    position: "QA Engineer",
    location: "Dhaka",
    type: "Full-Time",
    salary: "৳45,000",
    description: "Test financial applications.",
    status: "all",
  },
  {
    id: 5,
    companyName: "Tesla",
    position: "Software Engineer",
    location: "Remote",
    type: "Full-Time",
    salary: "৳110,000",
    description: "Work on AI-driven car software.",
    status: "all",
  },
  {
    id: 6,
    companyName: "Meta",
    position: "Product Manager",
    location: "Remote",
    type: "Full-Time",
    salary: "৳100,000",
    description: "Manage digital product lifecycle.",
    status: "all",
  },
  {
    id: 7,
    companyName: "Amazon",
    position: "Cloud Engineer",
    location: "Dhaka",
    type: "Full-Time",
    salary: "৳90,000",
    description: "Maintain AWS cloud infrastructure.",
    status: "all",
  },
  {
    id: 8,
    companyName: "Netflix",
    position: "Data Analyst",
    location: "Remote",
    type: "Part-Time",
    salary: "৳70,000",
    description: "Analyze user streaming data.",
    status: "all",
  },
];

let currentTab = "all";

function renderJobs() {
  const container = document.getElementById("jobContainer");
  const emptyState = document.getElementById("emptyState");
  container.innerHTML = "";

  const filtered = jobs.filter((job) =>
    currentTab === "all" ? true : job.status === currentTab,
  );

  document.getElementById("tabCount").innerText = filtered.length + " jobs";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  } else {
    emptyState.classList.add("hidden");
  }

  filtered.forEach((job) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-sm p-6";

    card.innerHTML = `
      <div class="flex justify-between">
        <div>
          <h3 class="font-semibold text-gray-800">${job.companyName}</h3>
          <p class="text-sm text-gray-500">${job.position}</p>
          <p class="text-xs text-gray-400 mt-1">
            ${job.location} • ${job.type} • ${job.salary}
          </p>
          <span class="inline-block bg-gray-100 text-xs px-2 py-1 mt-3 rounded">
            ${job.status === "all" ? "Not Applied" : job.status}
          </span>
          <p class="text-sm text-gray-600 mt-3">${job.description}</p>

          <div class="flex gap-2 mt-4">
            <button onclick="updateStatus(${job.id}, 'interview')"
              class="text-green-600 border border-green-500 px-3 py-1 text-xs rounded">
              Interview
            </button>
            <button onclick="updateStatus(${job.id}, 'rejected')"
              class="text-red-600 border border-red-500 px-3 py-1 text-xs rounded">
              Rejected
            </button>
          </div>
        </div>

        <button onclick="deleteJob(${job.id})"
          class="text-gray-400 hover:text-red-500 text-sm">
          <img src="delete-button.png"> 
        </button>
      </div>
    `;

    container.appendChild(card);
  });

  updateDashboard();
}

function updateStatus(id, status) {
  const job = jobs.find((j) => j.id === id);
  job.status = job.status === status ? "all" : status;
  renderJobs();
}

function deleteJob(id) {
  const index = jobs.findIndex((j) => j.id === id);
  jobs.splice(index, 1);
  renderJobs();
}

function updateDashboard() {
  document.getElementById("totalCount").innerText = jobs.length;
  document.getElementById("interviewCount").innerText = jobs.filter(
    (j) => j.status === "interview",
  ).length;
  document.getElementById("rejectedCount").innerText = jobs.filter(
    (j) => j.status === "rejected",
  ).length;
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentTab = btn.dataset.tab;

    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("bg-blue-600", "text-white");
      b.classList.add("bg-gray-200");
    });

    btn.classList.add("bg-blue-600", "text-white");
    btn.classList.remove("bg-gray-200");

    renderJobs();
  });
});

renderJobs();
