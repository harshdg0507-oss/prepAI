@echo off
set "MAVEN_VERSION=3.9.6"
set "MAVEN_DIR=%~dp0.mvn\maven-%MAVEN_VERSION%"
set "MAVEN_ZIP=%~dp0.mvn\maven-%MAVEN_VERSION%.zip"

if not exist "%MAVEN_DIR%" (
    echo [MAVEN WRAPPER] Local Maven not found. Downloading Apache Maven %MAVEN_VERSION%...
    if not exist "%~dp0.mvn" mkdir "%~dp0.mvn"
    
    curl.exe -L -o "%MAVEN_ZIP%" "https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip"
    if %ERRORLEVEL% neq 0 (
        echo [MAVEN WRAPPER] Failed to download Maven using curl.
        exit /b %ERRORLEVEL%
    )
    
    echo [MAVEN WRAPPER] Extracting Maven archive...
    powershell -Command "Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%~dp0.mvn' -Force"
    if %ERRORLEVEL% neq 0 (
        echo [MAVEN WRAPPER] Extraction failed.
        exit /b %ERRORLEVEL%
    )
    
    echo [MAVEN WRAPPER] Setting up directories...
    move "%~dp0.mvn\apache-maven-%MAVEN_VERSION%" "%MAVEN_DIR%"
    del "%MAVEN_ZIP%"
    echo [MAVEN WRAPPER] Maven setup complete.
)

"%MAVEN_DIR%\bin\mvn.cmd" %*
