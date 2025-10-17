## Clinical Notes Manager - Server

This project is an Express API that powers a clinical note management tool. It allows users to create, list, and view clinical notes related to patients. Notes can be generated automatically from text or audio inputs using an AI-powered service.

This repository includes the backend implementation along with supporting artifacts such as wireframes, the visual sitemap, the database diagram, and the API contract, all located in the the [docs/](./docs/) directory.

---

## Features

The core functionality of the application includes the following:

- **Create new clinical notes**, either by typing text or uploading an audio recording.
  - Audio files are automatically transcribed to text.
  - Optionally, an AI-generated summary or structured version (e.g., SOAP format) is stored with the note.

- **List existing notes** showing patient name, creation date, status, and a short preview.
- **View note details** with the full content, optional summary, and patient information.
