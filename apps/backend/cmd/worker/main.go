// Command worker runs NEXORED background jobs.
//
// Stage 0 only provides a process that shuts down cleanly. Asynq wiring is
// introduced in Stage 1.
package main

import (
	"log/slog"
	"os"
	"os/signal"
	"syscall"
)

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	slog.SetDefault(logger)

	logger.Info("worker started")

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop

	logger.Info("worker stopped")
}
