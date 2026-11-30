pipeline {
    agent {
        label 'rootless-docker'
    }

    options {
        timestamps()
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
    }

    post {
        success {
            echo 'SUCCESS: Inventory Management System CI completed!'
        }

        failure {
            echo 'FAILURE: Check the Jenkins Console Output.'
        }

        always {
            echo 'CI Pipeline execution finished.'
        }
    }
}
