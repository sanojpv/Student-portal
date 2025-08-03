<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->
Objective: Design and develop a Student Management Portal using React, which allows users to view, add, edit, and delete student details. The portal must demonstrate use of React Hooks, API integration, form validation, React Router, Loaders, and Redux for state management 1. Student List issue if the changes removed on reload Page: - Display a list of students fetched from a mock API - Each item should display the student's name, email, and a "View" button. - Add "Delete" functionality with confirmation. - Use useEffect for API call, and handle loading/error states. - Navigate to this page using React Router (/student/:id). 2. Student Detail Page - Navigate to this page using React Router (/student/:id). - Display detailed student info using URL params and data loading with Loader functions (React Router). - Show a "Back to List" button. 3. Add / Edit Student Form - Form should have fields like: Full Name, Email, Phone. - Validate form inputs (e.g., required fields, email format). - Create, edit and delete must be done in the data stored in redux. No