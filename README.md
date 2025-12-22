Travlr Getaways – Full Stack Web Application
Architecture

This full stack project uses two different approaches to frontend development: a traditional Express-based website and a modern single-page application (SPA) built with Angular. The customer-facing side of the application uses Express with HTML templates (Handlebars), CSS, and JavaScript to dynamically render pages based on data retrieved from the database. This approach works well for public-facing content because it is simple, efficient, and easy to maintain for standard navigation and content display.

In contrast, the administrative side of the application is built as a SPA using Angular. The SPA provides a more interactive and responsive user experience, allowing administrators to add, edit, and delete trips without reloading the page. The Angular frontend communicates directly with the backend through RESTful API endpoints, which makes it more suitable for complex CRUD operations and real-time updates.

The backend uses a NoSQL MongoDB database because of its flexibility and ability to store data in a JSON-like document format. MongoDB works especially well with JavaScript-based stacks like MEAN because data structures can evolve without requiring strict schemas, making it easier to adapt to changing requirements during development. This flexibility was helpful as trip data and admin functionality were expanded throughout the project.

Functionality

JSON (JavaScript Object Notation) is different from JavaScript in that it is a lightweight data-interchange format rather than a programming language. While JavaScript is used to write logic and behavior in both the frontend and backend, JSON is used to structure and transmit data between them. In this project, JSON acts as the bridge between the Angular frontend, the Express API, and the MongoDB database. API endpoints return JSON responses, which Angular then consumes and displays in the user interface.

Throughout the development process, several areas of the codebase were refactored to improve functionality and efficiency. One major example was separating database logic from route handling by introducing models and controllers. Another was refactoring the Angular UI into reusable components such as trip list and trip card components. Reusable UI components improve maintainability, reduce duplicated code, and make it easier to apply updates consistently across the application. They also improve scalability, as new features can be added without rewriting existing logic.

Testing

Testing in a full stack application involves verifying that API endpoints correctly handle different HTTP methods such as GET, POST, PUT, and DELETE. In this project, tools like Postman were used to test API endpoints independently from the frontend to ensure data could be created, retrieved, updated, and deleted correctly. Testing also included verifying proper HTTP status codes and error handling.

With the addition of security features such as admin authentication, testing became more complex. Protected endpoints required valid authentication tokens, which meant testing both authorized and unauthorized access scenarios. This reinforced the importance of understanding how endpoints, middleware, and security layers interact in a full stack application. Proper testing ensures not only functionality but also data protection and access control.

Reflection

This course has been extremely valuable in helping me reach my professional goals by providing hands-on experience with full stack web development. I gained practical skills in building RESTful APIs, working with NoSQL databases, developing SPAs, and implementing authentication and security controls. I also improved my ability to debug complex issues across multiple layers of an application and learned how frontend and backend systems work together as a cohesive whole.

Overall, this course helped me develop real-world, marketable skills that are directly applicable to careers in software development and web engineering. Completing a fully functional full stack application from start to finish has increased my confidence and better prepared me for professional development work in modern web environments.
