pipeline {
    agent any

    parameters {
        string(name: 'TSTMART_BASE_URL', defaultValue: 'http://localhost:3000', description: 'URL of the running TestMart application')
        choice(name: 'MOBILE_TARGET', choices: ['both', 'android', 'ios'], description: 'Mobile platforms to test')
        string(name: 'ANDROID_AVD', defaultValue: 'Pixel_7_API_35', description: 'Android emulator AVD name')
        string(name: 'ANDROID_TESTMART_URL', defaultValue: 'http://10.0.2.2:3000', description: 'TestMart URL reachable from Android emulator')
        string(name: 'IOS_DEVICE_NAME', defaultValue: 'iPhone 16', description: 'iOS Simulator device name')
        string(name: 'IOS_PLATFORM_VERSION', defaultValue: '', description: 'Optional iOS Simulator platform version')
        string(name: 'IOS_TESTMART_URL', defaultValue: 'http://localhost:3000', description: 'TestMart URL reachable from iOS Simulator')
    }

    environment {
        CI = 'true'
        PATH = '/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin'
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
                sh 'rm -rf allure-results allure-report test-results playwright-report blob-report mobile-results appium.log appium.pid'
            }
        }

        stage('Dependencies') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
                sh 'npx playwright install'
                sh 'npm run mobile:android:install || true'
                sh 'npm run mobile:ios:install || true'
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

        stage('Run All Browser UI Tests') {
            steps {
                sh 'npx playwright test web-testmarthomepage web-testmartsearch --headed --reporter=html,junit,allure-playwright'
            }
        }

        stage('Start Appium') {
            steps {
                sh 'npx appium server --base-path / > appium.log 2>&1 & echo $! > appium.pid'
                sh '''#!/bin/bash
for i in {1..30}; do
  if curl --fail --silent http://127.0.0.1:4723/status >/dev/null; then
    echo "Appium is ready"
    exit 0
  fi
  sleep 1
done
cat appium.log
exit 1
'''
            }
        }

        stage('Start Android Emulator') {
            when { expression { return params.MOBILE_TARGET == 'both' || params.MOBILE_TARGET == 'android' } }
            steps {
                sh '''#!/bin/bash
set -e
if command -v adb >/dev/null 2>&1 && command -v emulator >/dev/null 2>&1; then
  emulator -avd "$ANDROID_AVD" -no-window -no-boot-anim -no-snapshot-save >/dev/null 2>&1 &
  adb wait-for-device
  for i in {1..60}; do
    if [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\\r')" == "1" ]]; then
      echo "Android emulator is ready"
      exit 0
    fi
    sleep 2
  done
  echo "Android emulator did not boot"
  exit 1
else
  echo "Android SDK tools are unavailable on this Jenkins agent"
  exit 1
fi
'''
            }
        }

        stage('Start iOS Simulator') {
            when { expression { return params.MOBILE_TARGET == 'both' || params.MOBILE_TARGET == 'ios' } }
            steps {
                sh '''#!/bin/bash
set -e
if command -v xcrun >/dev/null 2>&1; then
  UDID=$(xcrun simctl list devices available -j | python3 -c 'import json,sys; d=json.load(sys.stdin)["devices"]; print(next((x["udid"] for devs in d.values() for x in devs if x["name"]==sys.argv[1] and x["isAvailable"]), ""))' "$IOS_DEVICE_NAME")
  if [ -z "$UDID" ]; then
    echo "iOS Simulator not found: $IOS_DEVICE_NAME"
    exit 1
  fi
  xcrun simctl boot "$UDID" 2>/dev/null || true
  echo "IOS_UDID=$UDID" > ios-env.properties
  echo "iOS Simulator is ready: $IOS_DEVICE_NAME ($UDID)"
else
  echo "Xcode tools are unavailable on this Jenkins agent"
  exit 1
fi
'''
            }
        }

        stage('Run Android Mobile Web') {
            when { expression { return params.MOBILE_TARGET == 'both' || params.MOBILE_TARGET == 'android' } }
            steps {
                sh 'ANDROID_AVD="$ANDROID_AVD" ANDROID_TESTMART_URL="$ANDROID_TESTMART_URL" npm run mobile:android'
            }
        }

        stage('Run iOS Mobile Web') {
            when { expression { return params.MOBILE_TARGET == 'both' || params.MOBILE_TARGET == 'ios' } }
            steps {
                sh 'IOS_UDID=$(sed "s/^IOS_UDID=//" ios-env.properties) IOS_DEVICE_NAME="$IOS_DEVICE_NAME" IOS_PLATFORM_VERSION="$IOS_PLATFORM_VERSION" IOS_TESTMART_URL="$IOS_TESTMART_URL" npm run mobile:ios'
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
            sh 'if [ -f appium.pid ]; then kill $(cat appium.pid) 2>/dev/null || true; fi'
            junit allowEmptyResults: true, testResults: 'test-results/playwright-results.xml,mobile-results/android-results.xml,mobile-results/ios-results.xml'
            allure([
                includeProperties: false,
                jdk: '',
                properties: [],
                reportBuildPolicy: 'ALWAYS',
                results: [[path: 'allure-results']]
            ])
            archiveArtifacts allowEmptyArchive: true, artifacts: 'test-results/**,playwright-report/**,allure-results/**,allure-report/**,mobile-results/**,appium.log', fingerprint: true
        }
    }
}
