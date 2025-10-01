# Mini E-Learning Platform

A simple, clean, and responsive e-learning platform built with HTML, CSS, and JavaScript.

## Features

### 🎓 Course Management
- **4 Pre-loaded Courses**: JavaScript Fundamentals, CSS Grid & Flexbox, React Development, and Node.js Backend Development
- **Course Details**: Each course includes detailed lessons, duration, and difficulty level
- **Progress Tracking**: Visual progress bars and completion status for each course

### 👤 User Authentication
- **Sign Up**: Create new user accounts with email and password
- **Login**: Secure authentication with form validation
- **User Sessions**: Persistent login state using localStorage
- **Personalized Progress**: Course completion tracking per user

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern Styling**: Clean, professional design with hover effects
- **Interactive Elements**: Smooth animations and transitions
- **Modal Windows**: Elegant login and signup forms

### ✅ Course Completion
- **Mark as Completed**: Users can mark courses as completed
- **Persistent Progress**: Completion status saved per user
- **Visual Indicators**: Clear status indicators for completed vs. not started courses

## Getting Started

1. **Clone the repository** (if using git):
   ```bash
   git clone <repository-url>
   cd mini-elearning-platform
   ```

2. **Open the application**:
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience

3. **Create an account**:
   - Click "Sign Up" to create a new account
   - Or use the demo credentials (if any exist)

## File Structure

```
mini-elearning-platform/
├── index.html          # Main home page
├── course-detail.html  # Course detail page
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Technology Stack

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with Flexbox/Grid, animations, and responsive design
- **JavaScript ES6+**: Interactive functionality and local storage
- **LocalStorage**: Client-side data persistence

## Key Components

### Course Data
- Stored in JavaScript array with comprehensive course information
- Includes lessons, duration, difficulty level, and completion status

### Authentication System
- Simple client-side authentication using localStorage
- Password-protected user accounts
- Session persistence across browser sessions

### Responsive Design
- Mobile-first approach with CSS Grid and Flexbox
- Breakpoints for tablets and desktop screens
- Touch-friendly interface elements

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

Potential improvements for the platform:

1. **Backend Integration**: Replace localStorage with a proper database
2. **Video Integration**: Add video lessons and playback functionality
3. **Quizzes & Assessments**: Interactive learning assessments
4. **Certificates**: Generate completion certificates
5. **Search & Filtering**: Course search and category filtering
6. **User Profiles**: Enhanced user profiles with avatars
7. **Discussion Forums**: Community features for learners

## Development

To modify or extend the platform:

1. **Course Data**: Edit the `courses` array in `script.js`
2. **Styling**: Modify `styles.css` for visual changes
3. **Functionality**: Add new features in `script.js`
4. **Layout**: Update HTML structure in the respective files

## License

This project is open source and available under the MIT License.

---

**Note**: This is a prototype/demo application. For production use, implement proper backend authentication, data validation, and security measures.
