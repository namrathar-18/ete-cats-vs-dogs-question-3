# Cats vs Dogs - DevOps ETE Question 3

**Student repo:** https://github.com/namrathar-18/ete-cats-vs-dogs-question-3.git  
**Docker Hub username:** `namrathar18`  
**Docker image:** `namrathar18/cats-vs-dogs`

## Question number

This project satisfies **Question 3**: GitHub repository setup, a Node.js web application, Docker image, Docker Compose with MongoDB persistent storage, Pull Request workflow, and GitHub Actions CI/CD.

## 1. Run in KillerCoda from scratch

Open a terminal and run the following commands. These commands do not require sudo for this workflow.

```bash
# 1. Install Docker and Docker Compose
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 git

# 2. Allow the current user to run Docker
sudo usermod -aG docker $USER
newgrp docker

# 3. Verify Docker
docker --version
docker compose version

# 4. Clone the repository
git clone https://github.com/namrathar-18/ete-cats-vs-dogs-question-3.git
cd ete-cats-vs-dogs-question-3

# 5. Configure Git identity
git config --global user.name "namrathar-18"
git config --global user.email "YOUR_GITHUB_EMAIL"

# 6. Create Docker Hub login secret locally if needed
docker login -u namrathar18

# 7. Build and start the application
docker compose up -d --build

# 8. Verify containers
docker compose ps
docker compose logs --tail=30 app
docker compose logs --tail=30 mongo

# 9. Test the application
curl http://localhost:3000
curl http://localhost:3000/health
curl http://localhost:3000/api/votes

# 10. Submit a vote
curl -X POST http://localhost:3000/api/vote \
  -H "Content-Type: application/json" \
  -d '{"choice":"cats"}'

# 11. Verify MongoDB data persistence
docker compose down
docker compose up -d
curl http://localhost:3000/api/votes

# 12. Push an image manually as a backup
docker build -t namrathar18/cats-vs-dogs:manual .
docker push namrathar18/cats-vs-dogs:manual

# 13. Stop the application
docker compose down

# 14. Remove containers and volumes only if a fresh reset is required
docker compose down -v
```

KillerCoda access: open port `3000` using the platform's port forwarding/expose port option. If port forwarding asks for the application port, enter `3000`.

## 2. GitHub Actions setup

In GitHub repository settings:

1. Open **Settings**.
2. Open **Secrets and variables** -> **Actions**.
3. Add:
   - `DOCKERHUB_USERNAME` = `namrathar18`
   - `DOCKERHUB_TOKEN` = a Docker Hub access token

The workflow at `.github/workflows/docker-publish.yml` runs tests, builds the Docker image, and pushes:

- `namrathar18/cats-vs-dogs:latest`
- `namrathar18/cats-vs-dogs:<commit SHA>`

Pull requests run the test stage but do not push to Docker Hub.

## 3. Feature branch and Pull Request commands

```bash
cd ete-cats-vs-dogs-question-3

git checkout -b feature/question-3-final

# Make a small visible code change in public/index.html, public/styles.css,
# or server.js, then save it.

git add .
git commit -m "Add final Cats vs Dogs Question 3 update"
git push -u origin feature/question-3-final
```

On GitHub:

1. Select **Compare & pull request**.
2. Set the base branch to `main`.
3. Set the compare branch to `feature/question-3-final`.
4. Add the title `Complete DevOps ETE Question 3`.
5. Submit the Pull Request.
6. Wait for the GitHub Actions workflow to finish.
7. Merge the Pull Request to `main`.

After merge, verify:

- **Actions** shows a green workflow run.
- Docker Hub shows the `latest` image and an image containing the commit SHA.
- The application runs with `docker compose up -d`.

## 4. Project structure

```text
ete-cats-vs-dogs-question-3/
├── .github/
│   └── workflows/
│       └── docker-publish.yml
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── test/
│   └── app.test.js
├── .dockerignore
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── package.json
├── README.md
├── QUESTION_3_SUBMISSION.html
└── server.js
```

## 5. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Web interface |
| GET | `/health` | Health check |
| GET | `/api/votes` | Return Cat and Dog totals |
| POST | `/api/vote` | Submit one vote |

Example:

```bash
curl -X POST http://localhost:3000/api/vote \
  -H "Content-Type: application/json" \
  -d '{"choice":"dogs"}'
```

## 6. Create the project ZIP

Run this command inside the parent directory after cloning the repository:

```bash
cd ..
zip -r ete-cats-vs-dogs-question-3_Question_3.zip ete-cats-vs-dogs-question-3 \
  -x "*/node_modules/*" "*/.git/*"
```

## Final DevOps Question 3 Submission
