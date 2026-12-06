/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file to update all personal info, projects, certificates,
 * software & tools, contact details, and social media links without
 * touching any React components or UI code.
 *
 * IMAGE FOLDERS (relative to /public):
 * - Profile photo:    public/images/profile.jpg          -> "/images/profile.jpg"
 * - Project images:   public/images/projects/            -> "/images/projects/project-01.jpg"
 * - Certificate imgs: public/images/certificates/        -> "/images/certificates/certificate-01.jpg"
 *
 * NOTE: If an image file does not exist yet, the website automatically renders
 * an elegant underwater placeholder with no broken image icon.
 * ============================================================================
 */

export const portfolioData = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL IDENTITY & HERO
  // --------------------------------------------------------------------------
  personal: {
    fullName: "Kafka Satya Putra",
    roles: [
      "Visual Designer",
      "Games Enthusiast",
      "Motion Creator",
    ],
    heroTagline: "Exploring creativity through design, motion, and digital experiences.",
    introduction:
      "I'm Kafka Satya Putra, a visual designer and motion creator with a strong interest in digital art, 3D design, and games. I enjoy exploring creative ideas and turning them into visual experiences through design, motion, and technology.",
    location: "Indonesia",
    profileImage: "/images/profile.jpg",
  },

  // --------------------------------------------------------------------------
  // 2. ABOUT SECTION — EDUCATION, EXPERIENCE & ACHIEVEMENT
  // --------------------------------------------------------------------------
  about: {
    sectionTitle: "Beyond the Surface.",
    education: [
      {
        id: "edu-smk",
        institution: "SMK Negeri Jumo",
        detail: "Desain Komunikasi Visual (DKV)",
        type: "Vocational High School",
      },
    ],
    experience: [
      {
        id: "exp-school",
        title: "School Creative Projects",
        organization: "Desain Komunikasi Visual (DKV)",
        description: "Hands-on creative visual design, digital illustration, and motion exploration projects.",
      },
      {
        id: "exp-pkl",
        title: "Internship (PKL)",
        organization: "Print Shop, Yogyakarta",
        description: "Practical industry internship working on print production workflows and commercial visual layouts.",
      },
    ],
    achievements: [
      {
        id: "ach-3d-game",
        title: "3rd Place — 3D Art Game Competition",
        category: "Vocational High School / DKV Category",
        level: "Kabupaten Level",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. PORTFOLIO — TAB 1: PROJECTS
  // --------------------------------------------------------------------------
  // HOW TO ADD A NEW PROJECT:
  // 1. Place your project image inside: public/images/projects/ (e.g. project-01.jpg)
  // 2. Copy the example object below into the `projects` array and fill in your details.
  //
  // EXAMPLE PROJECT ENTRY:
  // {
  //   id: "project-01",
  //   title: "Deep Sea Environment Concept",
  //   category: "3D Art",
  //   date: "2026",
  //   description: "A 3D game environment study exploring bioluminescent lighting and organic sculpting.",
  //   thumbnail: "/images/projects/project-01.jpg",
  //   gallery: [
  //     "/images/projects/project-01.jpg",
  //     "/images/projects/project-01-wireframe.jpg",
  //   ],
  //   tools: ["Blender 3D", "Adobe Substance 3D Painter"],
  //   link: "https://...", // Optional: omit or leave "" if there is no external link
  // },
  projects: [],

  // --------------------------------------------------------------------------
  // 4. PORTFOLIO — TAB 2: CERTIFICATES
  // --------------------------------------------------------------------------
  // HOW TO ADD A NEW CERTIFICATE:
  // 1. Place your certificate image inside: public/images/certificates/ (e.g. certificate-01.jpg)
  // 2. Copy the example object below into the `certificates` array and fill in your real details.
  //
  // EXAMPLE CERTIFICATE ENTRY:
  // {
  //   id: "certificate-01",
  //   title: "Certificate Title",
  //   issuer: "Issuing Institution",
  //   date: "Month Year",
  //   image: "/images/certificates/certificate-01.jpg",
  //   description: "Optional brief description of the certification or award.",
  // },
  certificates: [],

  // --------------------------------------------------------------------------
  // 5. PORTFOLIO — TAB 3: SOFTWARE & TOOLS
  // --------------------------------------------------------------------------
  // Organized by category. Add or edit entries here to update the Software & Tools tab.
  softwareCategories: [
    {
      id: "design",
      label: "Design",
      items: [
        {
          id: "photoshop",
          name: "Adobe Photoshop",
          iconKey: "photoshop",
          category: "Design",
        },
        {
          id: "illustrator",
          name: "Adobe Illustrator",
          iconKey: "illustrator",
          category: "Design",
        },
        {
          id: "after-effects",
          name: "Adobe After Effects",
          iconKey: "after-effects",
          category: "Design",
        },
        {
          id: "coreldraw",
          name: "CorelDRAW",
          iconKey: "coreldraw",
          category: "Design",
        },
      ],
    },
    {
      id: "3d",
      label: "3D",
      items: [
        {
          id: "blender",
          name: "Blender 3D",
          iconKey: "blender",
          category: "3D",
        },
        {
          id: "substance-painter",
          name: "Adobe Substance 3D Painter",
          iconKey: "substance-painter",
          category: "3D",
        },
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 6. CONTACT & SOCIAL MEDIA
  // --------------------------------------------------------------------------
  // IMPORTANT: Only entries in `socialLinks` that have a valid, non-empty `url`
  // will be rendered as clickable profile links.
  //
  // EXAMPLE SOCIAL LINK ENTRY:
  // {
  //   id: "instagram",
  //   platform: "Instagram",
  //   handle: "@kfkstyptr",
  //   url: "https://instagram.com/kfkstyptr",
  // },
  contact: {
    sectionTitle: "Let's Connect Beneath the Surface.",
    description:
      "Have an interesting idea, creative project, or collaboration in mind? Feel free to reach out.",
    name: "Kafka Satya Putra",
    email: "kafkastyaputra@gmail.com",
    socialHandle: "@kfkstyptr",
    socialLinks: [],
  },

  // --------------------------------------------------------------------------
  // 7. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    tagline: "Designed with creativity. Inspired by the ocean.",
  },
};
