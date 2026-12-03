GO ?= go
BIN_DIR ?= bin

.PHONY: build test lint fmt vet run migrate-up migrate-down openapi-lint openapi-generate clean

build:
	$(GO) build -trimpath -o $(BIN_DIR)/api ./cmd/api
	$(GO) build -trimpath -o $(BIN_DIR)/worker ./cmd/worker

test:
	$(GO) test ./...

lint:
	golangci-lint run ./...

fmt:
	gofmt -w $$(find . -name '*.go' -not -path './vendor/*')

vet:
	$(GO) vet ./...

run:
	$(GO) run ./cmd/api

migrate-up:
	migrate -path migrations -database "$$DATABASE_URL" up

migrate-down:
	migrate -path migrations -database "$$DATABASE_URL" down 1

openapi-lint:
	spectral lint api/openapi.yaml

openapi-generate:
	oapi-codegen -config api/oapi-codegen.yaml api/openapi.yaml

clean:
	rm -rf $(BIN_DIR)
