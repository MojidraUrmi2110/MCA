# Practical 7: API Integration

## Aim
To fetch data from a public API and display it in a React application.

## Description
In this practical, we integrate a public API with a React application using the Fetch API and the `useEffect()` hook.

We use JSONPlaceholder, a free fake online REST API, to fetch data in JSON format and display it on the webpage.

## API Used
- **API Name:** JSONPlaceholder
- **API URL:** https://jsonplaceholder.typicode.com/users
- **Method:** GET

## Technologies Used
- HTML
- CSS
- JavaScript
- React.js
- Fetch API
- JSONPlaceholder API

## Features
- Fetch data from a public API.
- Display API data in a list or cards.
- Show a Loading message while fetching data.
- Display an error message if the API request fails.
- Use React `useState()` to manage application state.
- Use React `useEffect()` to fetch data.

## Steps to Run the Project

1. Open the project folder in VS Code.
2. Open the terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the React application:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal in your browser.

## Expected Output
The React application fetches user details from JSONPlaceholder API and displays them on the webpage.

The application also displays:
- Loading message while fetching data.
- User details after successful fetching.
- Error message if the API request fails.

## Conclusion
In this practical, we learned how to integrate a public API with a React application, fetch JSON data using Fetch API and `useEffect()`, and display the data using React components.
