// Navigation function
function navigateTo(page) {
  window.location.href = page
}

// Make mockLetters global for sample letter loading
window.mockLetters = [
  {
    id: "modern",
    title: "A Modern Hello",
    style: "modern",
    body: "Dear friend,\n\nIn this digital age, I wanted to reach out and remind you that human connection still matters. Despite all the technology around us, the simple act of writing a letter remains one of the most beautiful ways to touch someone's heart.\n\nI hope this message finds you well and brings a smile to your face.\n\nWith warm regards,\nA fellow letter writer",
    author: "Anonymous",
    isPrivate: false,
  },
  {
    id: "love",
    title: "Love in the Digital Age",
    style: "love-letter",
    body: "My Dearest,\n\nEvery morning I wake up thinking of you, and every night I fall asleep with your name on my lips. Distance means nothing when someone means everything.\n\nYour love is like a gentle breeze that carries me through each day, and I am grateful for every moment we share, even if it's through these digital letters.\n\nForever yours,\nWith all my love",
    author: "Secret Admirer",
    isPrivate: false,
  },
  {
    id: "oldschool",
    title: "Memories of Yesterday",
    style: "old-school",
    body: "Dear Old Friend,\n\nAs I sit here with my morning coffee, I am reminded of the days when we would spend hours talking about our dreams and aspirations. Time has passed, seasons have changed, but the memories we created together remain as vivid as ever.\n\nI hope life has been kind to you, and that you still chase your dreams with the same passion we once shared.\n\nYours in friendship,\nAn old companion",
    author: "Time Traveler",
    isPrivate: false,
  },
  // Add extra sample letters here
  {
    id: "inspire1",
    title: "Keep Going",
    style: "modern",
    body: "Dear Dreamer,\n\nEvery step you take, no matter how small, brings you closer to your dreams. Remember, even the tallest trees started as tiny seeds. Keep going, keep growing.\n\nWith encouragement,\nA Fellow Traveler",
    author: "A Fellow Traveler",
    isPrivate: false,
  },
  {
    id: "inspire2",
    title: "To Someone Who Needs Hope",
    style: "vintage",
    body: "Dear Friend,\n\nIf today feels heavy, know that tomorrow brings new light. You are stronger than you think, and you are never alone. This letter is a gentle reminder that hope is always within reach.\n\nWith warmth,\nSomeone Who Cares",
    author: "Someone Who Cares",
    isPrivate: false,
  }
]

const mockInboxLetters = [
  {
    id: "inbox1",
    title: "A Letter from Home",
    style: "old-school",
    body: "My dear child,\n\nI hope this letter finds you in good health and high spirits. The garden is blooming beautifully this spring, and I thought of you when I saw the roses you planted last year.\n\nWe miss you dearly and look forward to your next visit.\n\nWith all our love,\nMom and Dad",
    author: "Family",
    date: "2 days ago",
  },
  {
    id: "inbox2",
    title: "Thank You",
    style: "modern",
    body: "Dear Friend,\n\nI wanted to take a moment to thank you for your kindness during a difficult time. Your words of encouragement meant more to me than you'll ever know.\n\nPeople like you make the world a brighter place.\n\nGratefully yours,\nSomeone you helped",
    author: "Grateful Heart",
    date: "1 week ago",
  },
  {
    id: "inbox3",
    title: "Thinking of You",
    style: "love-letter",
    body: "Beloved,\n\nJust a quick note to let you know that you're in my thoughts today. I saw a sunset that reminded me of the first evening we spent together, and I couldn't help but smile.\n\nCounting the days until we meet again.\n\nAll my love,\nYour devoted one",
    author: "Your Love",
    date: "3 days ago",
  },
]

const mockNotes = [
  {
    id: "note1",
    content: "You are braver than you believe, stronger than you seem, and smarter than you think. 🌟",
    expiresIn: "18h 32m",
    from: "Anonymous Friend",
  },
  {
    id: "note2",
    content: "Remember to take a deep breath and appreciate this moment. You're doing great! 💙",
    expiresIn: "2h 15m",
    from: "Mindful Soul",
  },
  {
    id: "note3",
    content: "Someone is thinking of you right now and hoping you have a wonderful day. ✨",
    expiresIn: "1d 4h",
    from: "Secret Well-wisher",
  },
]

// Initialize page-specific functionality
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  switch (currentPage) {
    case "write-letter.html":
      initWriteLetter()
      break
    case "read-letter.html":
      initReadLetter()
      break
    case "drop-note.html":
      initDropNote()
      break
    case "inbox.html":
      initInbox()
      break
  }
})

// Write Letter Page Functions
function initWriteLetter() {
  const visibilityRadios = document.querySelectorAll('input[name="visibility"]')
  const passwordGroup = document.getElementById("passwordGroup")
  const letterForm = document.getElementById("letterForm")

  // Handle visibility toggle
  visibilityRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      if (this.value === "private") {
        passwordGroup.style.display = "block"
      } else {
        passwordGroup.style.display = "none"
      }
    })
  })

  // Handle form submission
  letterForm.addEventListener("submit", (e) => {
    e.preventDefault()
    submitLetter()
  })
}

function submitLetter() {
  const title = document.getElementById("letterTitle").value
  const body = document.getElementById("letterBody").value
  const style = document.getElementById("letterStyle").value
  const visibility = document.querySelector('input[name="visibility"]:checked').value
  const password = document.getElementById("letterPassword").value

  // Mock submission
  const letterId = "letter_" + Date.now()

  // Show success message
  alert(
    `Letter "${title}" has been submitted successfully!\n\nLetter ID: ${letterId}\nStyle: ${style}\nVisibility: ${visibility}`,
  )

  // Reset form
  document.getElementById("letterForm").reset()
  document.getElementById("passwordGroup").style.display = "none"
}

// Read Letter Page Functions
function initReadLetter() {
  // Auto-focus on letter ID input
  document.getElementById("letterId").focus()
}

function accessLetter() {
  const letterId = document.getElementById("letterId").value.toLowerCase()
  const password = document.getElementById("readPassword").value

  if (!letterId) {
    alert("Please enter a letter ID or link.")
    return
  }

  // Check if it's a sample letter
  const letter = mockLetters.find((l) => l.id === letterId)

  if (letter) {
    displayLetter(letter)
  } else {
    alert("Letter not found. Please check the ID and try again.")
  }
}

function displayLetter(letter) {
  const letterContent = createLetterHTML(letter.title, letter.body, letter.style)
  const contentDiv = document.getElementById("letterContent")
  contentDiv.innerHTML = letterContent
  document.getElementById("letterAccess").style.display = "none"
  document.getElementById("letterDisplay").style.display = "block"
  // Add fade-in-up animation
  contentDiv.classList.remove("fade-in-up")
  void contentDiv.offsetWidth // trigger reflow
  contentDiv.classList.add("fade-in-up")
}

function backToAccess() {
  document.getElementById("letterDisplay").style.display = "none"
  document.getElementById("letterAccess").style.display = "block"
  document.getElementById("letterId").value = ""
  document.getElementById("readPassword").value = ""
}

function createLetterHTML(title, body, style) {
  // Map style value to class
  let styleClass = "letter-modern"
  if (style === "love" || style === "love-letter") styleClass = "letter-love"
  else if (style === "vintage") styleClass = "letter-vintage"
  else if (style === "formal") styleClass = "letter-formal"

  return `
        <div class="letter-content ${styleClass}">
            <h2 class="letter-title">${title}</h2>
            <div class="letter-body">${body}</div>
        </div>
    `
}

// Drop Note Page Functions
function initDropNote() {
  const noteContent = document.getElementById("noteContent")
  const charCount = document.getElementById("charCount")
  const noteForm = document.getElementById("noteForm")

  // Character counter
  noteContent.addEventListener("input", function () {
    const count = this.value.length
    charCount.textContent = count

    if (count > 100) {
      charCount.style.color = "red"
    } else {
      charCount.style.color = "var(--text-light)"
    }
  })

  // Handle form submission
  noteForm.addEventListener("submit", (e) => {
    e.preventDefault()
    dropNote()
  })
}

function dropNote() {
  const content = document.getElementById("noteContent").value
  const expiration = document.getElementById("noteExpiration").value
  const recipientId = document.getElementById("recipientId").value
  const password = document.getElementById("notePassword").value

  if (!content.trim()) {
    alert("Please write a note before dropping it.")
    return
  }

  // Generate mock note ID
  const noteId = "note_" + Date.now()
  const expirationTime = new Date()
  expirationTime.setHours(expirationTime.getHours() + Number.parseInt(expiration))

  // Show success modal
  document.getElementById("generatedNoteId").textContent = noteId
  document.getElementById("noteExpirationTime").textContent = expirationTime.toLocaleString()
  document.getElementById("noteSuccessModal").style.display = "block"

  // Reset form
  document.getElementById("noteForm").reset()
  document.getElementById("charCount").textContent = "0"
}

function closeNoteSuccess() {
  document.getElementById("noteSuccessModal").style.display = "none"
}

// Inbox Page Functions
function initInbox() {
  populateInboxLetters()
  populateInboxNotes()
}

function populateInboxLetters() {
  const lettersGrid = document.getElementById("lettersGrid")
  lettersGrid.innerHTML = ""
  mockInboxLetters.forEach((letter, idx) => {
    const envelope = document.createElement("div")
    envelope.className = "envelope float-in"
    envelope.style.animationDelay = (idx * 0.1) + "s"
    envelope.onclick = () => openInboxLetter(letter)
    envelope.innerHTML = `
      <div class="envelope-content">
        <h4 class="envelope-title">${letter.title}</h4>
        <p class="envelope-meta">From: ${letter.author} • ${letter.date}</p>
        <p class="envelope-preview">${letter.body.substring(0, 100)}...</p>
      </div>
    `
    lettersGrid.appendChild(envelope)
  })
}

function populateInboxNotes() {
  const notesGrid = document.getElementById("notesGrid")
  notesGrid.innerHTML = ""
  mockNotes.forEach((note, idx) => {
    const noteCard = document.createElement("div")
    noteCard.className = "note-card float-in"
    noteCard.style.animationDelay = (idx * 0.1) + "s"
    noteCard.innerHTML = `
      <div class="note-content">
        <p class="note-text">${note.content}</p>
        <div class="note-meta">
          <p>From: ${note.from}</p>
          <p class="note-countdown">Expires in: ${note.expiresIn}</p>
        </div>
      </div>
    `
    notesGrid.appendChild(noteCard)
  })
}

function openInboxLetter(letter) {
  const letterContent = createLetterHTML(letter.title, letter.body, letter.style)
  document.getElementById("inboxLetterContent").innerHTML = letterContent
  document.getElementById("inboxLetterModal").style.display = "block"
}

function closeInboxLetter() {
  document.getElementById("inboxLetterModal").style.display = "none"
}

// Make loadSampleLetter global for use in HTML
window.loadSampleLetter = function(id) {
  const letter = window.mockLetters.find(l => l.id === id)
  if (letter) {
    displayLetter(letter)
  }
}

// Close modals when clicking outside
window.addEventListener("click", (event) => {
  const modals = document.querySelectorAll(".modal")
  modals.forEach((modal) => {
    if (event.target === modal) {
      modal.style.display = "none"
    }
  })
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add loading states for buttons
function addLoadingState(button, originalText, loadingText) {
  button.disabled = true
  button.textContent = loadingText

  setTimeout(() => {
    button.disabled = false
    button.textContent = originalText
  }, 2000)
}

// Utility function to generate random IDs
function generateId(prefix = "id") {
  return prefix + "_" + Math.random().toString(36).substr(2, 9)
}

// Add some delightful interactions
document.addEventListener("DOMContentLoaded", () => {
  // Add hover effects to cards
  const cards = document.querySelectorAll(".feature-card, .envelope, .note-card, .sample-card")
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
  // Enhance sample letter cards with animation
  const sampleCards = document.querySelectorAll(".sample-card")
  sampleCards.forEach((card, idx) => {
    card.classList.add("fade-in-up")
    card.style.animationDelay = (idx * 0.1) + "s"
  })
})
document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("theme-toggle")

  // Load saved theme from localStorage
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme")
  }

  toggleButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme")

    // Save preference
    if (document.body.classList.contains("dark-theme")) {
      localStorage.setItem("theme", "dark")
    } else {
      localStorage.setItem("theme", "light")
    }
  })
})

// Where to see animations:
// - Inbox: When you open inbox.html, the letters and notes cards animate in with a float-in effect.
// - Sample Letters: On read-letter.html, the sample letter cards animate in with fade-in-up.
// - Feature Cards: On index.html, feature cards animate on hover and click (scale/translate).
// - Modals: Opening modals (like letter preview, profile, or note success) uses fade/slide animations.
