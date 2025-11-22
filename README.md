# Todo Application

A modern, feature-rich Todo Application built with React and Vite. This application allows users to manage their tasks efficiently with a beautiful and intuitive user interface.

## Features

✅ **Add a task** - Create new tasks quickly with a simple input field  
✏️ **Edit a task** - Modify existing tasks inline  
🗑️ **Delete a task** - Remove tasks you no longer need  
☑️ **Mark as completed/uncompleted** - Toggle task completion status  

### Additional Features

- **Local Storage Persistence** - Your tasks are saved automatically and persist across browser sessions
- **Task Statistics** - View total, completed, and pending task counts
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI** - Beautiful gradient design with smooth animations
- **Keyboard Shortcuts** - Press Enter to add/edit tasks, Escape to cancel editing

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **CSS3** - Custom styling with animations and responsive design
- **LocalStorage API** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd terdt
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Vite and configure the build settings
6. Click "Deploy"

**Build Settings (auto-detected by Vercel):**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Deploy to Render

1. Push your code to GitHub
2. Go to [Render](https://render.com)
3. Click "New" → "Static Site"
4. Connect your GitHub repository
5. Configure settings:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
6. Click "Create Static Site"

## Project Structure

```
terdt/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## Usage

1. **Adding a Task**: Type your task in the input field and click "Add Task" or press Enter
2. **Completing a Task**: Click the checkbox next to a task to mark it as completed
3. **Editing a Task**: Click the "Edit" button on any task, modify the text, and click "Save" or press Enter
4. **Deleting a Task**: Click the "Delete" button on any task to remove it
5. **Viewing Statistics**: Check the bottom of the app for task statistics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as a take-home assignment for VertexArc Technologies.

## Author

Created as part of the VertexArc Technologies selection process.

---

**Note**: This application uses browser localStorage to persist data. Tasks are stored locally in your browser and will not sync across devices.

