
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-24'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies'
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running automated Jest tests'
                sh 'npm test'
            }
        }

        stage('Build Application') {
            steps {
                echo 'Verifying application files'
                sh 'test -f server.js'
                sh 'test -f Dockerfile'
                echo 'Application build checks completed'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Jenkins CI pipeline completed!'
        }
        failure {
            echo 'FAILURE: Check the Jenkins console output.'
        }
        always {
            echo 'Pipeline execution finished.'
        }
    }
}
