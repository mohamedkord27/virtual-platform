const adminEmail = "admin@support.com";
const adminPass = "12345";

// LOGIN
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("error-msg");

    if (email === adminEmail && pass === adminPass) {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "home.html";
    } else {
      msg.textContent = "Invalid email or password!";
      msg.style.color = "red";
    }
  });
}

// CHECK LOGIN
if (
  !localStorage.getItem("loggedIn") &&
  !window.location.href.includes("index.html")
) {
  window.location.href = "index.html";
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
  });
}

// APPOINTMENTS
const apptForm = document.getElementById("apptForm");
if (apptForm) {
  const apptTable = document.querySelector("#apptTable tbody");
  let appointments = JSON.parse(localStorage.getItem("appointments") || "[]");
  let editingIndex = -1; // Track which item is being edited

  const render = () => {
    apptTable.innerHTML = "";
    appointments.forEach((a, i) => {
      apptTable.innerHTML += `
        <tr>
          <td>${a.name}</td>
          <td>${a.service}</td>
          <td>${a.date}</td>
          <td>${a.time}</td>
          <td>
            <button class="edit" onclick="editAppt(${i})">Edit</button>
            <button class="delete" onclick="deleteAppt(${i})">Delete</button>
          </td>
        </tr>`;
    });
  };

  render();

  apptForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const obj = {
      name: document.getElementById("name").value,
      service: document.getElementById("service").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
    };

    if (editingIndex >= 0) {
      // Update existing appointment
      appointments[editingIndex] = obj;
      editingIndex = -1; // Reset editing state
    } else {
      // Add new appointment
      appointments.push(obj);
    }

    localStorage.setItem("appointments", JSON.stringify(appointments));
    render();
    apptForm.reset();
  });

  window.deleteAppt = (i) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
      appointments.splice(i, 1);
      localStorage.setItem("appointments", JSON.stringify(appointments));
      render();
    }
  };

  window.editAppt = (i) => {
    const a = appointments[i];
    document.getElementById("name").value = a.name;
    document.getElementById("service").value = a.service;
    document.getElementById("date").value = a.date;
    document.getElementById("time").value = a.time;
    editingIndex = i; // Set editing state
  };
}

// BENEFICIARIES
const benForm = document.getElementById("beneficiaryForm");
if (benForm) {
  const benTable = document.querySelector("#beneficiaryTable tbody");
  let beneficiaries = JSON.parse(localStorage.getItem("beneficiaries") || "[]");
  let editingBenIndex = -1; // Track which beneficiary is being edited

  const renderBens = () => {
    benTable.innerHTML = "";
    beneficiaries.forEach((b, i) => {
      benTable.innerHTML += `
        <tr>
          <td>${b.name}</td>
          <td>${b.age}</td>
          <td>${b.contact}</td>
          <td>
            <button class="edit" onclick="editBen(${i})">Edit</button>
            <button class="delete" onclick="deleteBen(${i})">Delete</button>
          </td>
        </tr>`;
    });
  };

  renderBens();

  benForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const obj = {
      name: document.getElementById("bname").value,
      age: document.getElementById("bage").value,
      contact: document.getElementById("bcontact").value,
    };

    if (editingBenIndex >= 0) {
      // Update existing beneficiary
      beneficiaries[editingBenIndex] = obj;
      editingBenIndex = -1; // Reset editing state
    } else {
      // Add new beneficiary
      beneficiaries.push(obj);
    }

    localStorage.setItem("beneficiaries", JSON.stringify(beneficiaries));
    renderBens();
    benForm.reset();
  });

  window.deleteBen = (i) => {
    if (confirm("Are you sure you want to delete this beneficiary?")) {
      beneficiaries.splice(i, 1);
      localStorage.setItem("beneficiaries", JSON.stringify(beneficiaries));
      renderBens();
    }
  };

  window.editBen = (i) => {
    const b = beneficiaries[i];
    document.getElementById("bname").value = b.name;
    document.getElementById("bage").value = b.age;
    document.getElementById("bcontact").value = b.contact;
    editingBenIndex = i; // Set editing state
  };
}

// CHAT - Enhanced with realistic conversations
const chatForm = document.getElementById("chatForm");
if (chatForm) {
  const chatBox = document.getElementById("chatBox");
  let conversationHistory = JSON.parse(
    localStorage.getItem("chatHistory") || "[]"
  );

  // Load previous conversation
  if (conversationHistory.length > 0) {
    conversationHistory.forEach((msg) => {
      chatBox.innerHTML += msg;
    });
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  // Welcome message
  if (conversationHistory.length === 0) {
    const welcomeMsg = `<p class="support-msg"><strong>Support:</strong> Hello! Welcome to Social Support Unit. How can I assist you today?</p>`;
    chatBox.innerHTML += welcomeMsg;
    conversationHistory.push(welcomeMsg);
  }

  // Response patterns for different types of queries
  const getSupportResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Greetings
    if (
      message.includes("hello") ||
      message.includes("hi") ||
      message.includes("hey")
    ) {
      return "Hello! I'm here to help you with your social support needs. What can I assist you with today?";
    }

    // Appointments
    if (
      message.includes("appointment") ||
      message.includes("book") ||
      message.includes("schedule")
    ) {
      return "I can help you with appointments! You can book appointments for Social Counseling, Health Support, Family Guidance, or Legal Advice. Would you like me to guide you through the booking process?";
    }

    // Beneficiaries
    if (
      message.includes("beneficiary") ||
      message.includes("add person") ||
      message.includes("register")
    ) {
      return "For beneficiary registration, you can add new beneficiaries through the Beneficiaries section. I can help you understand the process or answer questions about beneficiary management.";
    }

    // Technical issues
    if (
      message.includes("problem") ||
      message.includes("issue") ||
      message.includes("not working") ||
      message.includes("error")
    ) {
      return "I understand you're experiencing an issue. Let me help you troubleshoot. Can you describe what specific problem you're encountering?";
    }

    // Login issues
    if (
      message.includes("login") ||
      message.includes("password") ||
      message.includes("access")
    ) {
      return "For login issues, please use the credentials: admin@support.com with password 12345. If you're still having trouble, let me know what error message you're seeing.";
    }

    // General help
    if (
      message.includes("help") ||
      message.includes("how") ||
      message.includes("what")
    ) {
      return "I'm here to help! This platform allows you to manage appointments and beneficiaries. You can navigate between different sections using the menu. What specific task would you like assistance with?";
    }

    // Thank you responses
    if (message.includes("thank") || message.includes("thanks")) {
      return "You're very welcome! I'm glad I could help. Is there anything else you need assistance with?";
    }

    // Goodbye
    if (
      message.includes("bye") ||
      message.includes("goodbye") ||
      message.includes("see you")
    ) {
      return "Goodbye! Feel free to reach out anytime if you need assistance. Have a great day!";
    }

    // Default responses based on context
    const defaultResponses = [
      "I understand your concern. Let me help you with that. Can you provide more details?",
      "That's a great question! I'd be happy to assist you with that. What specific information do you need?",
      "I'm here to support you. Could you tell me more about what you're looking for?",
      "Let me help you with that. What would you like to know more about?",
      "I can definitely help you with that. What's your main concern or question?",
    ];

    return defaultResponses[
      Math.floor(Math.random() * defaultResponses.length)
    ];
  };

  // Simulate typing indicator
  const showTypingIndicator = () => {
    const typingMsg = `<p class="typing-indicator"><strong>Support:</strong> <span class="typing-dots">...</span></p>`;
    chatBox.innerHTML += typingMsg;
    chatBox.scrollTop = chatBox.scrollHeight;
    return typingMsg;
  };

  const removeTypingIndicator = (typingElement) => {
    if (typingElement && typingElement.parentNode) {
      typingElement.parentNode.removeChild(typingElement);
    }
  };

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("chatInput").value.trim();
    if (!msg) return;

    // Add user message
    const userMsg = `<p class="user-msg"><strong>You:</strong> ${msg}</p>`;
    chatBox.innerHTML += userMsg;
    conversationHistory.push(userMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
    document.getElementById("chatInput").value = "";

    // Show typing indicator
    const typingElement = showTypingIndicator();

    // Simulate realistic response time (1-3 seconds)
    const responseTime = Math.random() * 2000 + 1000;

    setTimeout(() => {
      removeTypingIndicator(typingElement);

      const response = getSupportResponse(msg);
      const supportMsg = `<p class="support-msg"><strong>Support:</strong> ${response}</p>`;
      chatBox.innerHTML += supportMsg;
      conversationHistory.push(supportMsg);
      chatBox.scrollTop = chatBox.scrollHeight;

      // Save conversation history
      localStorage.setItem("chatHistory", JSON.stringify(conversationHistory));
    }, responseTime);
  });
}

// Theme management
class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem("theme") || "light";
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.setupThemeToggle();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    this.currentTheme = theme;
    localStorage.setItem("theme", theme);
    this.updateThemeIcon();
  }

  toggleTheme() {
    const newTheme = this.currentTheme === "light" ? "dark" : "light";
    this.applyTheme(newTheme);
  }

  updateThemeIcon() {
    const themeIcon = document.querySelector(".theme-icon");
    if (themeIcon) {
      themeIcon.textContent = this.currentTheme === "light" ? "🌙" : "☀️";
    }
  }

  setupThemeToggle() {
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        this.toggleTheme();
      });
    }
  }
}

// Navigation management
class NavigationManager {
  constructor() {
    this.setupActiveLinks();
  }

  setupActiveLinks() {
    const currentPage =
      window.location.pathname.split("/").pop() || "home.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");

      if (
        href === currentPage ||
        (currentPage === "" && href === "home.html") ||
        (currentPage === "index.html" && href === "home.html")
      ) {
        link.classList.add("active");
      }
    });
  }
}

// Initialize theme and navigation
document.addEventListener("DOMContentLoaded", () => {
  new ThemeManager();
  new NavigationManager();
});

// Update stats on home page
function updateStats() {
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]");
  const beneficiaries = JSON.parse(
    localStorage.getItem("beneficiaries") || "[]"
  );

  const appointmentCount = document.getElementById("appointmentCount");
  const beneficiaryCount = document.getElementById("beneficiaryCount");

  if (appointmentCount) {
    appointmentCount.textContent = appointments.length;
  }

  if (beneficiaryCount) {
    beneficiaryCount.textContent = beneficiaries.length;
  }
}

// Call updateStats when page loads
document.addEventListener("DOMContentLoaded", updateStats);
