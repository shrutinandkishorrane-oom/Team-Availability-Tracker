# Team Availability Tracker

A responsive web application that helps teams view and manage the availability of their members. Users can change a member's availability, and updates are saved in an SQLite database.

## Project Screenshot

![Team Availability Tracker](screenshot.png)

## Technologies Used

- Python
- Flask
- SQLite
- HTML5
- CSS3
- JavaScript
- Fetch API

## Features

- Displays all team members with their names and roles.
- Shows the total number of team members.
- Displays the number of available members.
- Allows users to change availability.
- Saves changes in an SQLite database.
- Validates API requests.
- Handles server errors and network failures.
- Responsive design for desktop and mobile devices.
- Updates the interface only after successful server responses.

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd virtualworks-full-stack-development-task-5
```

### 2. Create a virtual environment

```bash
py -m venv .venv
```

### 3. Activate the environment (Windows PowerShell)

```powershell
.\.venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```bash
py -m pip install -r starter/requirements.txt
```

### 5. Run the application

```bash
py starter/app.py
```

Open the application at:

http://127.0.0.1:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/members` | Retrieves all team members |
| PATCH | `/members/<id>` | Updates member availability |

### Example PATCH Request

```json
{
  "available": false
}
```

The API accepts only Boolean values (`true` or `false`).

## Testing Results

The official `check_members.py` test script was executed successfully.

**Result: 13 passed, 0 failed.**

Tests included:
- Retrieving team members.
- Checking response fields and Boolean values.
- Updating availability.
- Checking database persistence.
- Rejecting invalid request values.
- Handling missing and unknown member IDs.
- Restoring original member availability.

Additional manual testing:
- Failure handling.
- Availability update and refresh.
- Mobile responsiveness.

## Project Structure

```text
virtualworks-full-stack-development-task-5/
│
├── starter/
│   ├── app.py
│   ├── members.json
│   ├── requirements.txt
│   └── static/
│       ├── index.html
│       ├── style.css
│       └── app.js
│
├── check_members.py
├── api_contract.md
├── failure_testing.md
├── mobile_checklist.md
├── confirmed_update.png
├── screenshot.png
└── README.md
```

## What I Learned

- Building REST API endpoints using Flask.
- Working with SQLite databases.
- Using JavaScript Fetch API for frontend and backend communication.
- Validating API requests and handling errors.
- Creating responsive web interfaces.
- Testing backend functionality and database updates.

## Acknowledgement

Developed as part of the VirtualWorks Full Stack Development Internship Task 5.
