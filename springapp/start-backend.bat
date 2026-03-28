@echo off
echo Starting Spring Boot Backend...
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Java is not installed or not in PATH
    echo Please install Java 17 or higher
    pause
    exit /b 1
)

echo Java found. Checking for Maven...

REM Try Maven first
where mvn >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo Maven found. Starting with Maven...
    mvn spring-boot:run
) else (
    echo Maven not found. Trying Maven Wrapper...
    if exist mvnw.cmd (
        mvnw.cmd spring-boot:run
    ) else (
        echo Neither Maven nor Maven Wrapper found.
        echo.
        echo PLEASE USE YOUR IDE TO RUN THE APPLICATION:
        echo 1. Open your Java IDE (IntelliJ, Eclipse, VS Code)
        echo 2. Import the springapp project
        echo 3. Find: src/main/java/com/examly/springapp/DemoApplication.java
        echo 4. Right-click and Run DemoApplication
        echo.
        pause
    )
)

pause