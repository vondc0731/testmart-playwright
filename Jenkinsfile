pipeline {
    agent any

    parameters {
        string(name: 'TSTMART_BASE_URL', defaultValue: 'http://localhost:3000', description: 'URL of the running TestMart application')
    }

    environment {
        CI = 'true'
        PATH = '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin'
        TSTMART_BASE_URL = "${params.TSTMART_BASE_URL}"
        PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'test-results/playwright-results.xml'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Clean Previous Results') {
            steps {
                sh 'rm -rf allure-results allure-report test-results playwright-report blob-report'
            }
        }

        stage('Dependencies') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
                sh 'npx playwright install --with-deps'
            }
        }

        stage('Wait for TestMart') {
            steps {
                sh '''#!/bin/bash
set -e
for i in {1..30}; do
  if curl --fail --silent --show-error "$TSTMART_BASE_URL" >/dev/null; then
    echo "TestMart is available at $TSTMART_BASE_URL"
    exit 0
  fi
  echo "Waiting for TestMart... ($i/30)"
  sleep 2
done
echo "TestMart is not available at $TSTMART_BASE_URL"
exit 1
'''
            }
        }

        stage('Run Web UI Tests') {
            steps {
                sh 'npx playwright test web-testmarthomepage web-testmartsearch --headed --reporter=html,junit,allure-playwright'
            }
        }

        stage('Generate Allure Report') {
            steps {
                sh 'npm run allure:generate'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'test-results/playwright-results.xml'
            allure([
                includeProperties: false,
                jdk: '',
                properties: [],
                reportBuildPolicy: 'ALWAYS',
                results: [[path: 'allure-results']]
            ])
            archiveArtifacts allowEmptyArchive: true, artifacts: 'test-results/**,playwright-report/**,allure-results/**,allure-report/**', fingerprint: true
        }
    }
}
