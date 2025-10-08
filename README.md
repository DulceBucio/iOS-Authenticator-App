# Toki
## API Installation & Setup guide
### 1. Prerequisites
Make sure you have the following installed:
- Docker
- Docker compose

### 2. Environment Variables
- Copy this .env.example in the back directory and rename it to .env
- Update the values as needed

````
MYSQL_ROOT_PASSWORD=<your_password>
MYSQL_DATABASE=authenticator
MYSQL_USER=<your_user>
MYSQL_PASSWORD=<your_password>
DB_HOST=db
DB_PORT=<your_port>
DB = 3000
````

**Important:** any environment variable could be different except from the DB_HOST, as it should match the service name from the docker-compose file.

### 3. Build and Run Containers
Build the container with:
````
docker compose up --build
````

Now the API and DB is accessible!

## API Usage
This is a minimum API only implemented to test the iOS Authenticator App. It creates users and can enable a Two Factor Authentication for logging. The available routes are listed below.

| Method | Route | Body | Expected Response | Description |
|--------|-------|-------|-------------------| ------------|
| POST   | ```/users/``` | ``` { "email": string, "password": string }``` | ```{ "userId": int, "email": string } ``` | Registers a new user with the provided credentials |
| POST | ```/auth/login```| ``` { "email": string, "password": string }``` | ```{ "userId": int, "otpAuth": false } ``` |Authenticates a user. Returns the user ID and whether two-factor authentication (2FA) is enabled |
| POST | ```/auth/setup2FA```| ``` { "userId": int }``` | ```{ "qrCodeUrl": string (base64) } ``` | Generates and stores a TOTP secret for the user, returning a base64-encoded QR code to set up the authenticator app. |
| POST | ```/auth/verify2A```| ``` { "userId": int, "token": string }``` | ```{ "userId": int } ``` | Verifies the provided one-time password (OTP) against the stored secret. |


