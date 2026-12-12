# Team Availability Tracker

A responsive full-stack web application that helps teams view and manage the availability of their members. Users can update availability, and all changes are saved in an SQLite database.

## Project Screenshot

![Team Availability Tracker](screenshot.png)

## Features

- Displays all team members with their names and roles.
- Shows total team members and available members.
- Allows users to update member availability.
- Saves availability changes in an SQLite database.
- Provides real-time frontend updates using JavaScript Fetch API.
- Validates API requests and handles errors.
- Prevents incorrect updates when the server request fails.
- Responsive design for desktop, tablet and mobile devices.
- Displays clear success and error messages.

## Technologies Used

- Python 3.15.3
- Flask
- SQLite
- HTML5
- CSS3
- JavaScript
- Fetch API

## Project Structure

```text
Team-Availability-Tracker/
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
├── README.txt
├── README_template.md
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/shrutinandkishorrane-oom/Team-Availability-Tracker.git
cd Team-Availability-Tracker
```

### 2. Create a virtual environment

```powershell
py -m venv .venv
```

### 3. Activate the virtual environment

```powershell
.\.venv\Scripts\Activate.ps1
```

### 4. Install dependencies

```powershell
py -m pip install -r starter/requirements.txt
```

### 5. Run the application

```powershell
py starter/app.py
```

Open the application in your browser:

http://127.0.0.1:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/members` | Retrieves all team members |
| PATCH | `/members/<id>` | Updates a member's availability |

### Example PATCH Request

```json
{
  "available": false
}
```

The API accepts only Boolean values: `true` or `false`.

## Testing Results

The official VirtualWorks test script `check_members.py` was executed successfully.

**Testing Result: 13 Passed, 0 Failed**

The following were tested:

- GET members API response.
- Member data and Boolean availability values.
- PATCH availability updates.
- Database persistence.
- Invalid request validation.
- Missing availability field.
- Null values.
- Non-JSON request body.
- Unknown member ID.
- Restoration of original availability.

Additional manual testing:

- Server failure handling.
- Availability update and refresh.
- Mobile responsiveness.
- Frontend and backend integration.

## Learning Outcomes

Through this project, I learned:

- How to develop REST APIs using Flask.
- How to connect Python applications with SQLite.
- How to use JavaScript Fetch API.
- How to validate API requests.
- How to handle server and network errors.
- How to build responsive web interfaces.
- How to test backend functionality.

## Acknowledgement

Developed as part of the VirtualWorks Full Stack Development Internship – Task 5.

