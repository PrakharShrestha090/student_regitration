# EduReg - Student Registration Portal

A fully functional, frontend-only student registration web application with rich features and modern design.

## 🌟 Features

### **Authentication**
- Student signup with comprehensive form validation
- Secure login system with password encoding
- Session management using localStorage
- Auto-redirect on successful authentication

### **Dashboard** (12 Navigation Features)
1. **Overview** - Statistics, announcements, quick actions
2. **Course Catalog** - Browse 31 courses across 5 departments
3. **My Registrations** - Manage enrolled courses
4. **Schedule** - Weekly timetable visualization
5. **Grades** - CGPA, SGPA, semester grades
6. **Attendance** - Course-wise attendance tracker with progress bars
7. **Fees** - Fee management with detailed breakdown
8. **Library** - Issued books and due dates
9. **Exam Schedule** - Upcoming examinations
10. **Academic Calendar** - Important dates and events
11. **Profile** - Update personal information
12. **Help** - Support and FAQ

### **Course Catalog**
- **31 diverse courses** across 5 departments:
  - Computer Science (8 courses)
  - Data Science (6 courses)
  - Business Administration (6 courses)
  - Economics (5 courses)
  - Engineering (6 courses)

- **Smart filtering:**
  - Search by code, title, or instructor
  - Filter by department, level (100-400), day
  - Real-time seat availability
  - Color-coded status badges

- **Registration management:**
  - Maximum 21 credits per term
  - Automatic conflict detection
  - Instant enrollment updates

### **Program Options**
- BSc Computer Science
- BSc Data Science
- B.E Computer Science ✨
- B.E Electronics ✨
- B.E Mechanical ✨
- BBA
- BA Economics

## 🚀 Quick Start

### **Option 1: Direct File Access**
1. Open `index.html` in any modern web browser
2. Click "Create Account" or "Log In"
3. Start using the application!

### **Option 2: Live Server (Recommended)**
1. Install VS Code extension "Live Server"
2. Right-click `index.html` → "Open with Live Server"
3. Browse to `http://127.0.0.1:5500`

## 📁 File Structure

```
student_registration/
├── index.html          # Landing page
├── login.html          # Login page
├── signup.html         # Signup page
├── home.html           # Dashboard (12 features)
├── app.js              # Frontend logic (~1,450 lines)
├── styles.css          # Styling (~420 lines)
├── assets/
│   └── logo.svg        # Application logo
└── README.md           # This file
```

## 💾 Data Storage

All data is stored in browser localStorage:

- `edureg:students` - Student accounts
- `edureg:courses` - Course catalog (31 courses)
- `edureg:currentUser` - Active session
- `edureg:announcements` - Announcements
- `edureg:calendar` - Academic calendar
- `edureg:library` - Library books
- `edureg:exams` - Exam schedules

> **Note:** Data persists only in the current browser. Clearing browser data will reset the application.

## 🎨 Design

- **Theme:** Modern dark theme with gradient backgrounds
- **UI:** Card-based layout with glassmorphism effects
- **Colors:** Premium blues and cyans
- **Typography:** System fonts for optimal performance
- **Responsive:** Works on desktop, tablet, and mobile

## 📊 Sample Data

The application auto-generates sample data for demonstration:

- ✅ 31 pre-loaded courses
- ✅ 3 announcements
- ✅ 8 academic calendar events
- ✅ Sample library books (after signup)
- ✅ Exam schedules (when courses registered)
- ✅ Sample grades (when courses registered)
- ✅ Attendance data (when courses registered)

## 🔧 Technical Details

- **No Backend Required:** Fully client-side application
- **No Dependencies:** Vanilla HTML, CSS, JavaScript
- **No Build Process:** Works out of the box
- **Offline Capable:** Works after initial load
- **Browser Support:** Chrome, Firefox, Safari, Edge (modern versions)

## 📱 Responsive Breakpoints

- **Desktop:** 1920px+
- **Laptop:** 1024px+
- **Tablet:** 768px+
- **Mobile:** 480px+

## 🎯 Use Cases

- **Educational:** Learn web development concepts
- **Demo:** Show student portal capabilities
- **Prototype:** Rapid prototyping of student systems
- **Portfolio:** Showcase frontend development skills

## ⚙️ Features Breakdown

### Grades Module
- Letter grade system (A, A-, B+, B, etc.)
- 9-point grade scale
- CGPA and SGPA calculation
- Semester grades table

### Attendance Tracker
- Course-wise attendance percentage
- Visual progress bars
- Color-coded status (green/yellow/red)
- 75% minimum requirement indicator

### Fee Management
- Total fees: ₹50,000
- Breakdown by category (tuition, lab, library, exam, other)
- Paid/Due amount tracking
- Payment due date

### Library System
- Issued books list
- Issue and due dates
- Overdue status detection
- Author information

### Exam Schedule
- Course-wise exam dates
- Time and venue details
- Auto-populated from registrations

### Academic Calendar
- Important dates and events
- Event type categorization:
  - 🔴 Important (deadlines)
  - 🔵 Academic (semester dates)
  - 🟢 Holiday (festivals)

## 🔒 Security Note

> **⚠️ Important:** This is a frontend-only demo application. Passwords are encoded with base64 (not secure). All data is visible in browser DevTools. **Not suitable for production use with real data.**

For production deployment, you would need:
- Backend server with proper authentication
- Database for persistent storage
- bcrypt or similar for password hashing
- HTTPS/TLS encryption
- Input sanitization and validation

## 🐛 Known Limitations

- Data stored in localStorage (not persistent across browsers)
- Password encoding (not encryption)
- No real-time sync between tabs
- No data export/import functionality
- browser storage limits (~5-10MB)

## 🎓 Learning Resources

If you want to extend this application:

1. **Add Backend:**
   - Use Node.js + Express
   - MongoDB or PostgreSQL
   - RESTful API endpoints

2. **Add Real-Time Features:**
   - WebSockets for live updates
   - Server-Sent Events

3. **Add More Features:**
   - Chat/messaging
   - File uploads (assignments)
   - Video lectures
   - Discussion forums

## 📄 License

This is an educational project. Feel free to use and modify for learning purposes.

## 🤝 Contributing

This is a standalone demo project. If you want to add features:
1. Fork the project
2. Create your feature branch
3. Test thoroughly
4. Submit improvements

## 📞 Support

For questions or issues:
- Check the Help section in the app
- Review the code comments in `app.js`
- Inspect browser console for debugging

---

**Built with ❤️ using Vanilla JavaScript**

No frameworks, no dependencies, just pure web development.

🌟 **Star this project if you found it helpful!**
