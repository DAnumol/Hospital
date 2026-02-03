# Hospital Management System

A comprehensive Hospital Management System with separate frontend and backend applications.

## Project Structure

```
Hospital/
├── frontend/          # React frontend application
└── backend/           # Node.js backend application
```

## Frontend

The frontend is built with React and Vite, featuring:
- Patient management
- OPD/IPD modules
- Pharmacy management
- Laboratory management
- Radiology management
- Billing system
- And more...

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Backend

The backend is built with Node.js and Express, using Sequelize ORM with MySQL database.

### Backend Setup

```bash
cd backend
npm install
npm start
```

## Environment Configuration

Both frontend and backend require `.env` files. Check the respective folders for `.env.example` files.

## Documentation

For detailed documentation, refer to the README files in each folder:
- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/)

## License

MIT
