@echo off
echo Starting Spring Boot Backend...
echo.

REM Check if Maven is installed
where mvn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Maven not found. Using Maven Wrapper...
    if exist mvnw.cmd (
        mvnw.cmd spring-boot:run
    ) else (
        echo Maven Wrapper not found. Please install Maven or use IDE to run DemoApplication.java
        echo.
        echo Alternative: Open DemoApplication.java in your IDE and run it directly
        pause
    )
) else (
    echo Maven found. Starting application...
    mvn spring-boot:run
)

pause