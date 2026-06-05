# Modern React Portfolio Website

A modern, responsive portfolio website built with React and Tailwind CSS. Features a clean design with smooth scrolling navigation and functional components.

## 🚀 Features

- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean and professional design with Tailwind CSS
- **Smooth Navigation**: Single-page application with smooth scrolling
- **Functional Components**: Built with modern React hooks
- **Contact Form**: Interactive contact form with validation
- **Project Showcase**: Display your projects with GitHub links
- **Skills Section**: Visual representation of your technical skills

## 🛠️ Tech Stack

- **React 19** - Modern React with functional components
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and formatting

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx              # Main layout component
│   ├── common/
│   │   └── Navbar.jsx          # Navigation component
│   └── sections/
│       ├── Home.jsx            # Home section
│       ├── About.jsx           # About section
│       ├── Skills.jsx          # Skills section
│       ├── Projects.jsx        # Projects section
│       └── Contact.jsx         # Contact section
├── App.jsx                     # Main App component
├── index.css                   # Global styles with Tailwind
└── main.jsx                    # App entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

- `src/components/sections/Home.jsx` - Update name, tagline, and profile image
- `src/components/sections/About.jsx` - Update about text and experience
- `src/components/sections/Skills.jsx` - Update skills and proficiency levels
- `src/components/sections/Projects.jsx` - Update project information and links
- `src/components/sections/Contact.jsx` - Update contact information and social links

### Styling

The project uses Tailwind CSS for styling. You can customize colors, fonts, and spacing by:

1. Updating the `tailwind.config.js` file
2. Modifying component classes directly
3. Adding custom CSS in `src/index.css`

### Color Scheme

The default color scheme uses:
- Primary: Blue (`blue-600`)
- Background: Gray (`gray-50`, `white`)
- Text: Gray (`gray-900`, `gray-600`)

## 📱 Sections

### Home
- Hero section with name, tagline, and profile image
- Call-to-action buttons for projects and contact

### About
- Personal introduction and background
- Key achievements and experience
- Mission statement

### Skills
- Technical skills with progress bars
- Technology icons and proficiency levels
- Additional skills tags

### Projects
- Project cards with descriptions
- Technology stacks for each project
- GitHub and live demo links

### Contact
- Contact information and social links
- Interactive contact form
- Professional contact details

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

The project includes ESLint configuration for code quality. Run `npm run lint` to check for issues.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

Feel free to reach out if you have any questions or suggestions!

- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- GitHub: [Your GitHub](https://github.com/yourusername)