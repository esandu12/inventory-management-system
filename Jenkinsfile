pipeline {
    agent {
        label 'rootless-docker'
    }

    options {
        timestamps()
        timeout(time: 20, unit: 'MINUTES')
    }

    environment {
        COMPOSE_PROJECT_NAME = 'inventory-management-system'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out Inventory Management System'
                checkout scm
            }
        }

        stage('Backend Validation') {
            steps {
                sh '''
                    docker run --rm \
                    -v "$WORKSPACE/backend:/app" \
                    -w /app \
                    node:20 \
                    sh -c "npm ci && node --check server.js"
                '''
            }
        }

        stage('Frontend Lint and Build') {
            steps {
                sh '''
                    docker run --rm \
                    -v "$WORKSPACE/frontend:/app" \
                    -w /app \
                    node:20 \
                    sh -c "npm ci && npm run lint && npm run build"
                '''
            }
        }

        stage('Build Backend Docker Image') {
            steps {
                sh '''
                    docker build \
                    -t inventory-backend:ci-${BUILD_NUMBER} \
                    -t inventory-backend:latest \
                    ./backend
                '''
            }
        }

        stage('Build Frontend Docker Image') {
            steps {
                sh '''
                    docker build \
                    -t inventory-frontend:ci-${BUILD_NUMBER} \
                    -t inventory-frontend:latest \
                    ./frontend
                '''
            }
        }

        stage('Build Database Docker Image') {
            steps {
                sh '''
                    docker build \
                    -t inventory-database:ci-${BUILD_NUMBER} \
                    -t inventory-database:latest \
                    ./database
                '''
            }
        }

        stage('Deploy with Docker Compose') {
            steps {
                sh '''
                    docker compose \
                    -p "$COMPOSE_PROJECT_NAME" \
                    up -d --build
                '''
            }
        }

        stage('Wait for Application and Test Database') {
            steps {
                sh '''
                    echo "Waiting for backend and database..."

                    for i in $(seq 1 60); do
                        if curl -fsS \
                           http://localhost:5000/api/test-db \
                           -o /tmp/inventory-backend-test.json; then

                            if grep -q "Database connected successfully" \
                               /tmp/inventory-backend-test.json; then
                                echo "Backend and database are ready."
                                cat /tmp/inventory-backend-test.json
                                exit 0
                            fi
                        fi

                        echo "Waiting for database... attempt $i/60"
                        sleep 5
                    done

                    echo "ERROR: Backend/database readiness test failed."
                    docker compose -p "$COMPOSE_PROJECT_NAME" logs --tail=100
                    exit 1
                '''
            }
        }

        stage('Frontend Integration Test') {
            steps {
                sh '''
                    echo "Testing frontend to backend to MySQL..."

                    response=$(curl -fsS \
                        http://localhost:8080/api/test-db)

                    echo "$response"

                    echo "$response" | grep -q \
                        "Database connected successfully"

                    echo "Frontend integration test passed."
                '''
            }
        }

        stage('Verify Running Services') {
            steps {
                sh '''
                    docker compose \
                    -p "$COMPOSE_PROJECT_NAME" ps

                    docker ps \
                    --filter "name=inventory-"
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Complete Inventory Management System CI pipeline passed!'
        }

        failure {
            echo 'FAILURE: Check the Jenkins Console Output.'

            sh '''
                docker compose \
                -p "$COMPOSE_PROJECT_NAME" \
                logs --tail=100 || true
            '''
        }

        always {
            echo 'CI Pipeline execution finished.'
        }
    }
}
