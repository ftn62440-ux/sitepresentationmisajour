# Zyra Back - Setup & Run

## Prerequisites
1. Install Java 17: `winget install EclipseAdoptium.Temurin.17.JDK`
2. Install Maven: `winget install Apache.Maven` or download from https://maven.apache.org

## Run Locally
```bash
mvn clean package
java -jar target/zyra-back-1.0.0.jar
```

## Test Admin
http://localhost:8080/admin.html?role=1475227023315173669

## .env
```
ADMIN_ROLE=1475227023315173669
PORT=8080  # for Render
```

## Deploy Render
render.yaml configured.
