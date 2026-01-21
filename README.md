# Pet Project

[README in Russian](https://github.com/1mrasts/Todo-App-with-Redux/blob/main/README_RU.md)

## Todo List

This repository is intended to track the development process and changes of a Todo List web application.

The project was originally created for personal use, as most existing alternatives seemed insufficiently convenient and well thought out.  
In addition, this project is one of the complete pet projects that are planned to be used in my portfolio and resume.

## Technologies Used

### React and Vite

React and Vite are used as the core technologies for developing a multi-page and feature-rich web application with a clean architecture and high performance.

### Redux Toolkit

Redux Toolkit is used as a centralized state management solution, providing fast and convenient access to task data from any component of the application.

### dayjs

The dayjs library is used for working with dates. It significantly simplifies date handling compared to the native JavaScript `Date` object and improves code readability and maintainability.

## Features

### Adding reminders

The application allows creating reminders with a specified title, description, reminder date, and time.

### Deleting reminders

After a reminder is added to the list, a `D` button is available next to each item, allowing the corresponding reminder to be completely removed.

### Completing reminders

A reminder can be marked as completed by simply clicking on the reminder text itself.

### Reminder sorting

The application includes a reminder filtering system with three categories:

- **All**  
  Displays all reminders except completed ones.
- **Today**  
  Displays all reminders scheduled for the current day, including completed ones.
- **Completed**  
  Displays only reminders marked as completed.
