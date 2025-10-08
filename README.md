🏨 Hotel Booking Website (Django + React + Tailwind)
A complete Hotel Booking System where users can register, log in, browse hotels, make bookings, and manage wallet payments.
The backend is built with Django REST Framework, and the frontend is developed using React + Tailwind CSS.
________________________________________
🚀 Deployment Information
Frontend: React (Vite) hosted on Render
Backend: Django REST Framework hosted on Render
Database: SQLite (for demo purposes)
Authentication: JWT (Access + Refresh Tokens)
________________________________________
⚙️ Tech Stack
Layer	Technology Used
Frontend	React, Tailwind CSS
Backend	Django REST Framework
Authentication	JWT (SimpleJWT)
Deployment	Render
Database	SQLite
Email	Gmail SMTP (Local)
________________________________________
📧 SMTP Connection Test
✅ Gmail SMTP works perfectly in the local development server.
❌ SMTP connection fails on Render production server due to network restrictions.
🧪 Local Server Test Result
 
✅ SMTP connection successful!
☁️ Render Server Test Result
 
❌ SMTP connection failed: [Errno 101] Network is unreachable
⚠️ Note:
The free Render hosting environment blocks outbound SMTP connections (port 465/587) for security reasons.
Therefore, Gmail SMTP cannot be used directly on Render.
You can use one of these alternatives instead:
•	SendGrid
•	Mailgun
•	Brevo (Sendinblue)
________________________________________
🔗 Important URLs
Type	URL
Frontend	http://localhost:5173/
Backend	https://hotel-booking-website-46ia.onrender.com/
SMTP Check	/check-smtp/
________________________________________
👨‍💻 Developer
Name: Saidul Islam
Role: Full-Stack Developer
Stack: Django · React · Tailwind · REST API





# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
