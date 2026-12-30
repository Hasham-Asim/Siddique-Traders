/**
 * ==========================================================================
 * HASHAM ASIM — CENTRALIZED CERTIFICATIONS DATA
 * ==========================================================================
 * Add new certificates by appending an object to `items` below.
 * Empty categories are automatically hidden from the portfolio UI.
 *
 * Supported fields:
 *   - title           : Exact certificate title
 *   - organization    : Issuing organization name
 *   - issueDate       : Issue / completion date (leave "" if unknown)
 *   - credentialId    : Official credential ID (leave "" if unavailable)
 *   - credentialUrl   : Genuine verification URL (leave "" if none; button hidden)
 *   - certificateFile : Relative path to PDF/image in assets/docs/ (leave "" if not uploaded)
 *   - thumbnail       : Optional preview image path (leave "" for clean SVG monogram banner)
 *   - skills          : Array of relevant skills acquired
 *   - category        : Must match one of the category IDs in `categories`
 * ==========================================================================
 */

window.HASHAM_CERTIFICATIONS = {
  categories: [
    { id: "ai-ml", label: "Artificial Intelligence & Machine Learning" },
    { id: "python", label: "Python Programming" },
    { id: "cpp-dev", label: "C++ & Software Development" },
    { id: "data-science", label: "Data Science & Data Analysis" },
    { id: "cybersecurity", label: "Cybersecurity" },
    { id: "other-tech", label: "Other Technical Certifications" },
    { id: "honors", label: "Official Ranks & Recognitions" }
  ],

  items: [
    {
      title: "Python Programming Virtual Internship",
      organization: "CodeAlpha",
      orgMonogram: "CA",
      issueDate: "",
      credentialId: "",
      credentialUrl: "",
      certificateFile: "",
      thumbnail: "",
      skills: ["Python", "Problem Solving", "Console Applications"],
      category: "python"
    },
    {
      title: "C++ Programming Internship",
      organization: "Arch Technologies",
      orgMonogram: "AT",
      issueDate: "",
      credentialId: "",
      credentialUrl: "",
      certificateFile: "",
      thumbnail: "",
      skills: ["C++", "Object-Oriented Programming", "Software Fundamentals"],
      category: "cpp-dev"
    },
    {
      title: "1st Dan Taekwondo Black Belt",
      organization: "Kukkiwon (World Taekwondo Headquarters)",
      orgMonogram: "KW",
      issueDate: "14 August 2023",
      credentialId: "",
      credentialUrl: "",
      certificateFile: "",
      thumbnail: "",
      skills: ["Discipline", "Consistency", "Perseverance"],
      category: "honors"
    }
  ]
};
