# Legacy to New System Migration Frontend

### This project is a Vue 3 + Vuetify 3 frontend application designed to consume a Spring Boot REST API for migrating clients from a legacy system to a new system.
### It demonstrates clean architecture, reusable components, and professional frontend practices, highlighting senior-level development skills.


## 💿 Install

### Clone the repository and install dependencies:

- git clone 
- cd frontend
- npm install

# ✨ Features

- ### ` Modern Frontend Stack:` Vue 3 + Vuetify 3 for reactive UI and material design components.

- ### ` Component-Based Architecture:` Reusable components (LegacyClients.vue, NewClients.vue) to ensure maintainable and scalable code.

- ### ` Routing & State Management Ready:` Although this project is small, it is structured to support Vue Router and Pinia integration for larger applications.

- ### `HTTP Integration:` Axios is used to communicate with the Spring Boot backend.

- ### ` Visual Feedback:` Snackbar notifications provide user feedback on migrations.

- ### `Senior-Level Best Practices:`

- #### Clean separation of concerns between services, components, and views.

- #### Disabled buttons for already migrated clients to prevent errors.

- #### Error handling at the component level for better UX.

- #### In-memory state syncing between legacy and new client lists.

## 💡 Usage
### Start the Development Server
 - npm run dev

### Open your browser at http://localhost:3000 (default Vite port). Hot Module Replacement (HMR) allows live updates during development.

# Build for Production
- `npm run build`

### The production-ready files are output in the /dist folder. Deploy to any static hosting service.


# 📈 Technical Highlights

- ### Reusable API Service Layer: All backend calls are centralized in clientService.js.

- ### Reactive UI: Legacy clients table updates immediately after migration.

- ### Clear UX: Disabled migrate button for migrated clients and instant snackbar feedback.

- ### Scalable Architecture: Structured to support future routing, state management, and additional features.

# 📑 License

### MIT