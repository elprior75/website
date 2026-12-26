# Writing a Dockerfile & explaining each step as we go! 

# Multi-stage build:
#   Stage 1 (build): Node image, installs deps & compiles project to static files in /app/dist
#   Stage 2 (serve): small nginx image, copies to /app/dist, no Node / node_modules in final image

# We install Node into the Docker image as we'd install it onto our local machines.
# tsc & vite (run in build step) are both JS programs & requires node / npm to run.
FROM node:24-slim AS build
# name stage as build so stage two can copy files out of it.
# Using slim > alpine because Alpine uses musl lib and Debian uses glibc. 
# glibc / musl are translator layer programs use to interact with the Linux kernel (opening files, mem allocation etc..) 
# Native binaries (Rollown on Vite 8) mostly built/tested for glibc

# Creates /app dir inside image and runs commands from there (like cd)
WORKDIR /app

# Layer caching - every instruction creates a layer, Docker caches & reuses if nothing changed since last run. 
# npm ci only reruns when deps change, otherwise Docker uses the cached layer.
# using npm ci > npm i for reproducible builds. 
# npm ci installs exactly what is in the package-lock file & fails if package / package-lock disagree.
# whereas npm i can rewrite the lockfile if they disagree.
COPY package.json package-lock.json ./
RUN npm ci

# Copies project files into the image, minus whatever is defined in .dockerignore
# Intentionally copy the code files after dep install as code changes more often than deps.
# Once there's been a change, Docker will rebuild every step after.
# This implementation means a code edit in /src doesn't retrigger an unnecessary npm ci (these can be slow)
COPY . .
# Runs tsc -b && vite build, writes output to /app/dist
RUN npm run build

# Run locally with: docker build --target build -t website-build .
#   Builds an image in Docker Desktop with a lovely running image! 