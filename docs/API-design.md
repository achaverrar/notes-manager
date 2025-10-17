# API Design

- [REST Endpoints](#rest-endpoints)
  - [Patients](#patients)
    - [Get Patient By ID](#get-patient-by-id)
      - [Request](#request)
      - [Response](#response)
      - [Errors](#errors)
    - [Get All Patients](#get-all-patients)
      - [Request](#request-1)
      - [Response](#response-1)
      - [Errors](#errors-1)
  - [Notes](#notes)
    - [Create Note](#create-note)
      - [Request](#request-2)
      - [Response](#response-2)
      - [Errors](#errors-2)
    - [Get Note By ID](#get-note-by-id)
      - [Request](#request-3)
      - [Response](#response-3)
      - [Errors](#errors-3)
    - [Get All Notes](#get-all-notes)
      - [Request](#request-4)
      - [Response](#response-4)
      - [Errors](#errors-4)
- [Real-time Events](#real-time-events)
  - [Notify Note Processed](#notify-note-processed)

## REST Endpoints

### Patients

#### Get Patient By ID

##### Request

- **Endpoint:** `GET /api/v1/patients/:patientId`
- **Query parameters:** None
- **Path variables:**
  - patientId:
    - type: integer
    - required: yes
- **Body:** None

##### Response

- **Status:** `200 OK`
- **Body:**

```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "dob": "08-29-1980",
  "mrn": "12345678",
  "createdAt": "2025-10-16T00:00:00.000Z",
  "updatedAt": "2025-10-16T00:00:00.000Z"
}
```

##### Errors

- `400 Bad Request` - Invalid note ID format
- `404 Not found` - Note not found
- `500 Internal Server Error` – Something unexpected fails on the server

#### Get All Patients

##### Request

- **Endpoint:** `GET /api/v1/patients`
- **Query parameters:**
  - page:
    - type: integer
    - required: no
    - default: 1
    - min: 1
  - limit:
    - type: integer
    - required: no
    - default: 20
    - min: 1
    - max: 50
- **Path variables:** None
- **Body:** None

##### Response

- **Status:** `200 OK`
- **Body:**

```json
[
  {
    "id": 1,
    "fullName": "John Doe"
  },
  {
    "id": 2,
    "fullName": "Jane Smith"
  },
  {
    "id": 3,
    "fullName": "Mary Brown"
  }
]
```

##### Errors

- `400 Bad Request` - Invalid query params
- `500 Internal Server Error` - Something unexpected fails on the server

### Notes

#### Create Note From Text

##### Request

- **Endpoint:** `POST /api/v1/notes/text`
- **Query parameters:** None
- **Path variables:** None
- **Body:** Depends on input type:

```json
{
  "patientId": 1,
  "sourceType": "TEXT",
  "content": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
}
```

##### Response

- **Status:** `201 Created`
- **Body:**

```json
{
  "id": 1,
  "patientId": 1,
  "status": "PENDING",
  "sourceType": "TEXT",
  "createdAt": "2025-08-29T00:00:00.000Z",
  "updatedAt": "2025-08-29T00:00:00.000Z"
}
```

##### Errors

- `400 Bad Request` - Missing or invalid fields
- `404 Not Found` - PatientId doesn't match any existing patient.
- `500 Internal Server Error` – Something unexpected fails on the server

##### Request

- **Endpoint:** `POST /api/v1/notes/text`
- **Query parameters:** None
- **Path variables:** None
- **Body:** Depends on input type:

As form-data:

```
patientId: p12345
sourceType: AUDIO
recording: <binary file>
```

##### Response

- **Status:** `201 Created`
- **Body:**

```json
{
  "id": 1,
  "patientId": 1,
  "status": "PENDING",
  "sourceType": "TEXT",
  "createdAt": "2025-08-29T00:00:00.000Z",
  "updatedAt": "2025-08-29T00:00:00.000Z"
}
```

##### Errors

- `400 Bad Request` - Missing or invalid fields
- `404 Not Found` - PatientId doesn't match any existing patient.
- `415 Unsupported Media Type` - Uploaded file isn't a supported audio format
- `413 Payload Too Large` - Audio file exceeds the allowed size limit.
- `500 Internal Server Error` – Something unexpected fails on the server

#### Get Note By ID

##### Request

- **Endpoint:** `GET /api/v1/notes/:noteId`
- **Query parameters:** None
- **Path variables:**
  - noteId:
    - type: integer
    - required: yes
- **Body:** None

##### Response

- **Status:** `200 OK`
- **Body:**

```json
{
  "id": 1,
  "patientId": 1,
  "status": "PROCESSED",
  "summary": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "content": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "createdAt": "2025-08-29T00:00:00.000Z",
  "updatedAt": "2025-08-29T00:00:00.000Z"
}
```

##### Errors

- `400 Bad Request` - Invalid note ID format
- `404 Not found` - Note not found
- `500 Internal Server Error` – Something unexpected fails on the server

#### Get All Notes

##### Request

- **Endpoint:** `GET /api/v1/notes`
- **Query parameters:**
  - page:
    - type: integer
    - required: no
    - default: 1
    - min: 1
  - limit:
    - type: integer
    - required: no
    - default: 20
    - min: 1
    - max: 50
- **Path variables:** None
- **Body:** None

##### Response

- **Status:** `200 OK`
- **Body:**

```json
[
  {
    "id": 1,
    "patientId": 1,
    "status": "PROCESSED",
    "createdAt": "2025-08-29T00:00:00.000Z",
    "preview": "Patient reports mild fatigue over the past week, denies any fever"
  },
  {
    "id": 2,
    "patientId": 2,
    "status": "PENDING",
    "createdAt": "2025-09-02T00:00:00.000Z",
    "preview": null
  },
  {
    "id": 3,
    "patientId": 3,
    "status": "FAILED",
    "createdAt": "2025-10-16T00:00:00.000Z",
    "preview": null
  }
]
```

##### Errors

- `400 Bad Request` - Invalid query params
- `500 Internal Server Error` – Something unexpected fails on the server

## Real-time Events

### Notify Note Processed

- **Name:** `note:processed`
- **Emmitted by:** Server
- **Description:** Sent to the client when a note finishes processing.
- **Payload:**

```json
{
  "noteId": 1,
  "status": "PROCESSED",
  "timestamp": "2025-10-16T14:35:22Z"
}
```
