# HowU — Real-Time Chat Application

## Application Name

HowU

## Purpose

A real-time communication application that allows family and friends to connect and communicate through instant messaging and media sharing.

## Target Users

Family and friends

## Main Features

* One-to-one real-time chat
* Send and receive text messages
* Send images
* Send videos
* User authentication
* User profiles
* Online/offline status
* Typing indicator
* Message read/delivery status
* Conversation history

## Technology Stack

### Frontend

* React.js
* Redux Toolkit

### Backend

* Node.js
* Express.js

### Database

* MongoDB

## User Model

------------------------------------------------------------------------------------------
| Field          | Required | Unique | Default   | Purpose                               |
| -------------- | -------- | ------ | ------    | ------------------------------------- |
| name           | Yes      | No     | ------    | Display the name of the user          |
| email          | Yes      | Yes    | ------    | User's login identifier               |
| password       | Yes*     | No     | ------    | Hashed password for authentication    |
| authProvider   | Yes      | No     | local     | Identifies how the user authenticated |
| profilePicture | No       | No     | ------    | User's profile image                  |
| status         | Yes      | No     | offline   | Current online/offline state          |
| createdAt      | Automatic| ------ | Automatic | Account creation time                 |
| updatedAt      | Automatic| ------ | Automatic | Last profile/account update time      |
------------------------------------------------------------------------------------------

## Authentication

### Registration
1. Receive name, email and password.
2. Validate the input.
3. Check whether the email already exists.
4. Hash the password.
5. Create the user.
6. Generate authentication token.
7. Store the token in an HttpOnly cookie.
8. Return an appropriate response.

### Login
1. Receive email and password.
2. Validate the input.
3. Find the user by email.
4. Compare the entered password with the stored hash.
5. Generate authentication token if credentials are valid.
6. Store the token in an HttpOnly cookie.
7. Return an appropriate response.

### Authentication Method