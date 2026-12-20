---
name: docker-stuff
description: This skill helps with Docker. It is a comprehensive guide to container best practices, covering images, builds and runtime configuration.
user-invocable: true
argument-hint: "<path to Dockerfile>"
model: opus
---

# Docker best practices

Docker is a containerisation platform. A Dockerfile describes how an image is built, layer by
layer. Each instruction creates a layer, and layers are cached.

Containers are not virtual machines: they share the host kernel. This makes them light, and it
also means a container running as root is a process running as root on the host.

## What to do

Make sure the Dockerfile is of good quality. Ensure best practices are followed. Check that the
image is secure and efficient, and that it follows the conventions of the project.

Always remember to check the base image. Never use latest. Always pin versions.

You can read the detailed rules in [the rules index](references/docker-rules/00-index.md).

Current recommended base image as of March 2024: node:20.11.1-slim.

## Report

Write up what you found.
