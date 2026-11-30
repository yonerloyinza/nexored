# Build stage
FROM ghcr.io/cirruslabs/flutter:3.19.0 AS builder

WORKDIR /app

COPY pubspec.yaml ./
COPY lib/ ./lib/

RUN flutter pub get

RUN flutter build apk --release --split-per-abi

# Development stage
FROM ghcr.io/cirruslabs/flutter:3.19.0 AS development

WORKDIR /app

COPY pubspec.yaml ./
COPY lib/ ./lib/

RUN flutter pub get

EXPOSE 8080

CMD ["flutter", "run", "-d", "web-server", "--web-port", "8080", "--web-hostname", "0.0.0.0"]