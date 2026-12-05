# Update package index and install certificates
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg

# Install Docker Engine and Compose plugin
sudo apt-get install -y docker.io docker-compose-plugin

# Add your user to the docker group (avoids needing 'sudo' for docker commands)
sudo usermod -aG docker $USER

# Close terminal, re-open Ubuntu, and start Docker service
sudo service docker start

# Verify installation
docker compose version

mkdir my-docker-app && cd my-docker-app
code .

# Dockerfile

FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]


# docker-compose.yml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - PORT=3000
      - DB_HOST=db
    depends_on:
      - db
    restart: always

  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
      POSTGRES_DB: appdb
    ports:
      - "5432:5432"
    volumes:
      - db_data:/var/lib/postgresql/data
    restart: always

volumes:
  db_data: