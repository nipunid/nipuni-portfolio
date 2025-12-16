# Software Engineer Portfolio

A modern, professional portfolio website built with React and Tailwind CSS. This portfolio is designed to showcase your skills, experience, projects, and education in a clean, recruiter-friendly format.

## Features

- ✨ **Modern Design** - Clean, professional, and visually appealing
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🎯 **Recruiter-Friendly** - Optimized for job applications
- ⚡ **Fast Performance** - Built with Vite for optimal loading speeds
- 🎨 **Tailwind CSS** - Modern utility-first CSS framework

## Sections

1. **Hero Section** - Name, role, and professional summary
2. **About Me** - Personal introduction and approach
3. **Skills** - Technical skills, frameworks, and tools
4. **Experience** - Professional timeline (Intern → Associate → Software Engineer)
5. **Projects** - Featured projects with image gallery
6. **Ongoing Projects** - Current work in progress
7. **Education** - Academic background
8. **Contact** - Email, LinkedIn, and GitHub links

## Getting Started

### Prerequisites

- Node.js 18+ (20.19+ recommended for Vite)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update name, role, and professional summary
   - Update social media links (GitHub, LinkedIn)

2. **About Me** (`src/components/About.jsx`):
   - Customize the about text
   - Update "What I Do" and "My Approach" sections

3. **Skills** (`src/components/Skills.jsx`):
   - Update programming languages and proficiency levels
   - Add/remove frameworks and tools

4. **Experience** (`src/components/Experience.jsx`):
   - Update job titles, companies, locations, and dates
   - Customize job descriptions and responsibilities

5. **Projects** (`src/components/Projects.jsx`):
   - Replace with your actual projects
   - Update project images (currently using Unsplash placeholders)
   - Update GitHub and demo links

6. **Ongoing Projects** (`src/components/OngoingProjects.jsx`):
   - Update with your current projects
   - Adjust progress percentages

7. **Education** (`src/components/Education.jsx`):
   - Update degree, institution, and dates
   - Add your GPA and highlights

8. **Contact** (`src/components/Contact.jsx`):
   - Update email address
   - Update LinkedIn and GitHub profile URLs

### Styling

The portfolio uses Tailwind CSS v4. You can customize colors, spacing, and other design elements by modifying the Tailwind classes in each component.

### Images

Replace placeholder images in the Projects section with your actual project screenshots. You can:
- Add images to `public/` directory
- Use external image URLs
- Use image hosting services

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Header navigation
│   ├── Hero.jsx            # Hero section
│   ├── About.jsx           # About me section
│   ├── Skills.jsx          # Skills section
│   ├── Experience.jsx      # Experience timeline
│   ├── Projects.jsx        # Featured projects
│   ├── OngoingProjects.jsx # Ongoing projects
│   ├── Education.jsx       # Education section
│   └── Contact.jsx         # Contact section
├── App.jsx                 # Main app component
├── main.jsx                # Entry point
└── index.css               # Global styles with Tailwind
```

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling framework
- **React Hooks** - State management

## License

This project is open source and available for personal use.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using React and Tailwind CSS
# nipuni-portfolio
