SpendWise – Personal Finance Management
Dashboard

1.Overview
  ->SpendWise is a full-stack personal finance management application that helps users track income and expenses, monitor financial health, and visualize spending patterns through an interactive dashboard.
  ->The application is built using a Spring Boot REST API backend and a React frontend with real-time frontend-backend integration.


2.Features 
2.1Add income and expense transactions
2.2View all financial transactions
2.3Real-time balance calculation
2.4Income and expense summary dashboard
2.5Category-wise transaction tracking
2.6REST API integration using Axios
2.7H2 database integration using Spring Data JPA
2.8Responsive dashboard UI
2.9Full-stack CRUD architecture


3.Tech Stack
3.1Backend 
Java
Spring Boot
Spring Data JPA
H2 Database
Maven

3.2Frontend 
React.js
Axios
CSS


4.Tools 
Git
GitHub
VS Code


5.Project Structure
SpendWise
├── backend
└── frontend


6.Backend Setup
6.1Navigate to backend
cd backend/spendwise
6.2Run Spring Boot server
./mvnw spring-boot:run
6.3Backend runs on:
http://localhost:8080


7.Frontend Setup
7.1Navigate to frontend
cd frontend
7.2Install dependencies
npm install
7.3Start React app
npm start
7.4Frontend runs on:
http://localhost:3000


8.API Endpoints
8.1GET
/api/transactions - Fetch all transactions
8.2POST
/api/transactions - Add new transaction
8.3DELETE
/api/transactions/{id} - Delete transaction


9.Current Features Implemented
Full-stack React + Spring Boot integration
Financial summary dashboard
Transaction CRUD operations
Dynamic UI updates
Database persistence using H2


10.Planned Improvements
Pie chart analytics dashboard
JWT authentication
MySQL integration
Edit transaction functionality
Budget alerts and insights
Enhanced responsive UI