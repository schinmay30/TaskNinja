# Todo App Frontend

React 18 + Vite web application for managing todos with modern UI/UX.

## Quick Start

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API URL:**
   ```bash
   cp .env.example .env
   # Edit .env if needed (default is http://localhost:5000/api)
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

Open `http://localhost:5173` in your browser.

## Features

### User Interface
- Clean, modern design with Tailwind CSS
- Responsive layout (desktop, tablet, mobile)
- Dark/light mode ready
- Beautiful icons with Lucide React

### Todo Management
- Create, edit, delete todos
- Quick status changes
- Priority color coding
- Due date tracking with countdown
- Task descriptions and notes
- Inline editing

### Organization
- Custom categories with colors
- Filter by status, priority, category
- Sort by created date, priority, due date
- Search functionality

### Analytics
- Dashboard with key statistics
- Completion rate visualization
- Task distribution charts
- Overdue task detection
- Performance tips

### User Experience
- Real-time updates
- Responsive form validation
- Loading states
- Error handling
- Toast notifications (can be added)

## Tech Stack

- **React 18** - UI library
- **Vite 4** - Build tool
- **Tailwind CSS 3** - Styling
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **date-fns** - Date utilities
- **Lucide React** - Icons

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx       # Form for creating todos
│   │   ├── TodoList.jsx       # List of todos
│   │   ├── TodoItem.jsx       # Individual todo card
│   │   ├── Analytics.jsx      # Dashboard analytics
│   │   └── Categories.jsx     # Category management
│   ├── pages/
│   │   ├── Login.jsx          # Login page
│   │   ├── Register.jsx       # Registration page
│   │   └── Dashboard.jsx      # Main dashboard
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Styles
├── public/                    # Static assets
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

## Available Scripts

### Development
```bash
npm run dev
```
Runs the dev server on `http://localhost:5173`

### Production Build
```bash
npm run build
```
Creates optimized build in `dist/` folder

### Preview Build
```bash
npm run preview
```
Preview the production build locally

### Lint Code
```bash
npm run lint
```
Check code quality with ESLint

## Configuration

### API Connection

Default API URL: `http://localhost:5000/api`

To change:
1. Edit `.env` file
2. Set `VITE_API_URL=your-api-url`

Or edit `src/App.jsx`:
```javascript
const API_BASE_URL = 'your-api-url';
```

### Tailwind CSS

Customize colors and theme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

## Component Guide

### TodoForm
```jsx
<TodoForm onAddTodo={handleAddTodo} categories={categories} />
```
Creates new todos with validation

### TodoList
```jsx
<TodoList
  todos={todos}
  categories={categories}
  onUpdateTodo={handleUpdateTodo}
  onDeleteTodo={handleDeleteTodo}
/>
```
Displays and manages todo list

### TodoItem
```jsx
<TodoItem
  todo={todo}
  categories={categories}
  isExpanded={isExpanded}
  onExpand={onExpand}
  onUpdate={onUpdate}
  onDelete={onDelete}
/>
```
Individual todo with expand/collapse

### Analytics
```jsx
<Analytics stats={stats} todos={todos} />
```
Shows dashboard statistics and charts

### Categories
```jsx
<Categories
  categories={categories}
  onAddCategory={onAddCategory}
  onDeleteCategory={onDeleteCategory}
/>
```
Manage custom categories

## Authentication Flow

1. User registers with username, email, password
2. Backend validates and creates account
3. User logs in with username and password
4. Backend returns JWT token
5. Token stored in localStorage
6. Token sent in Authorization header for all requests
7. Token validates on each request

## API Integration

Uses Axios for HTTP requests:
```javascript
import axios from 'axios';

// GET
const response = await axios.get('/api/todos');

// POST
const response = await axios.post('/api/todos', { title: 'Todo' });

// PUT
const response = await axios.put('/api/todos/1', { status: 'completed' });

// DELETE
await axios.delete('/api/todos/1');
```

All requests automatically include JWT token in header.

## Styling

### Tailwind Classes
Uses Tailwind CSS utility classes for styling:
```jsx
<div className="bg-white rounded-lg shadow-md p-6">
```

### Custom CSS
Additional styles in `src/index.css`:
- Scrollbar styling
- Animations (slideIn, fadeIn)
- Custom properties

## Performance Optimizations

- Code splitting with React.lazy (can be added)
- Image optimization (can be added)
- Lazy loading routes
- Efficient re-renders

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Workflow

1. **Make changes** to components or pages
2. **Hot reload** automatically updates browser
3. **Check console** for errors
4. **Test in browser** to verify UI/UX
5. **Commit changes** to git

## Troubleshooting

### API connection error
- Ensure backend is running on port 5000
- Check VITE_API_URL in .env
- Check browser console for details

### Module not found error
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Tailwind styles not applied
```bash
# Rebuild Tailwind CSS
npm run dev
```

## Deployment

### Netlify
```bash
npm run build
# Deploy dist folder to Netlify
```

### Vercel
```bash
# Connect git repo to Vercel
# Automatic deployments on push
npm run build  # Test locally
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Performance Tips

- Use React DevTools Profiler
- Check Network tab for API calls
- Minimize bundle size
- Optimize images
- Use code splitting

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Notifications/Toast
- [ ] Task search
- [ ] Calendar view
- [ ] Mobile app
- [ ] Offline support
- [ ] Real-time collaboration
- [ ] Recurring tasks

## License

MIT License - free to use and modify

---

For setup instructions, see [docs/SETUP.md](../docs/SETUP.md)
For API documentation, see [docs/API.md](../docs/API.md)
For backend info, see [backend/README.md](../backend/README.md)
