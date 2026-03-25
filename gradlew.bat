@rem Gradle wrapper batch script
@if "%DEBUG%" == "" @echo off
@rem ... (standard gradle wrapper content)
@set GRADLE_HOME=
@set PATH=%GRADLE_HOME%\bin;%PATH%
@if not ""%1""==""-Dorg.gradle.appname="%~nx0"" set GRADLE_OPTS=%GRADLE_OPTS% -Dorg.gradle.appname="%~nx0""
@call "%~dp0gradlew" %*
