# Dog Breed Management API

A RESTful API built with Node.js, Express, and MongoDB for managing dog breed information. This API includes secure user authentication using Passport JWT and handles direct image uploads to Cloudinary.

## 🚀 Features

- **User Authentication**: Secure registration and login using JSON Web Tokens (JWT).
- **Cloudinary Integration**: Upload and manage dog images directly in the cloud using `multer-storage-cloudinary`.
- **CRUD Operations**: Create, Read, Update, and Delete dog profiles.
- **Protected Routes**: Middleware ensures that only authenticated users can modify or delete data.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: Passport.js, jsonwebtoken, bcryptjs
- **File Uploads**: Multer, Cloudinary

## ⚙️ Environment Variables

To run this project locally, you will need to create a `.env` file in the root directory and add the following variables:

```env
PORT=3002
MONGO_URI=your_mongodb_connection_string

# Cloudinary Credentials (for image uploads)
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

## 💻 Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ANSUJKMEHER/Dog-API-Task.git
   cd Dog-API-Task
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node index.js
   ```
   *The server will start on `http://localhost:3002`.*

## 📖 API Endpoints

### Authentication
| Method | Endpoint | Description | Requires Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user | No |
| `POST` | `/auth/login` | Login and receive a JWT | No |

### Dogs
| Method | Endpoint | Description | Requires Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/get/dog` | Get a list of all dogs | No |
| `GET` | `/api/v1/get/dog/:id` | Get details of a specific dog | No |
| `POST` | `/api/v1/add/dog` | Add a new dog (accepts `form-data` image) | **Yes** |
| `PUT` | `/api/v1/update/dog/:id`| Update dog details or image | **Yes** |
| `DELETE`| `/api/v1/del/dog/:id` | Delete a dog profile | **Yes** |

## 🧪 Testing with Postman

When testing protected routes (`POST`, `PUT`, `DELETE`), you must include your JWT token in the **Headers**:
- **Key:** `Authorization`
- **Value:** `Bearer YOUR_JWT_TOKEN`

When uploading or updating an image, use the **Body -> form-data** tab and set the `image` key type to **File**.
