#!/bin/bash

# Cat Breeds Backend - Docker Deployment Script
# This script builds and deploys the Cat Breeds backend using Docker

set -e

echo "🐱 Cat Breeds Backend - Docker Deployment"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
IMAGE_NAME="cat-breeds-backend"
IMAGE_TAG="latest"
CONTAINER_NAME="cat-breeds-api"
NETWORK_NAME="cat-breeds-network"

# Functions
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is running
check_docker() {
    print_status "Checking Docker installation..."
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! docker info &> /dev/null; then
        print_error "Docker is not running. Please start Docker first."
        exit 1
    fi
    
    print_success "Docker is running"
}

# Clean up existing containers and images
cleanup() {
    print_status "Cleaning up existing containers and images..."
    
    # Stop and remove existing container
    if [ "$(docker ps -q -f name=$CONTAINER_NAME)" ]; then
        print_status "Stopping existing container..."
        docker stop $CONTAINER_NAME
    fi
    
    if [ "$(docker ps -aq -f name=$CONTAINER_NAME)" ]; then
        print_status "Removing existing container..."
        docker rm $CONTAINER_NAME
    fi
    
    # Remove existing image
    if [ "$(docker images -q $IMAGE_NAME:$IMAGE_TAG)" ]; then
        print_status "Removing existing image..."
        docker rmi $IMAGE_NAME:$IMAGE_TAG
    fi
    
    print_success "Cleanup completed"
}

# Build Docker image
build_image() {
    print_status "Building Docker image..."
    
    if docker build -t $IMAGE_NAME:$IMAGE_TAG .; then
        print_success "Docker image built successfully"
    else
        print_error "Failed to build Docker image"
        exit 1
    fi
}

# Create network if it doesn't exist
create_network() {
    print_status "Creating Docker network..."
    
    if ! docker network ls | grep -q $NETWORK_NAME; then
        docker network create $NETWORK_NAME
        print_success "Network '$NETWORK_NAME' created"
    else
        print_warning "Network '$NETWORK_NAME' already exists"
    fi
}

# Run container
run_container() {
    print_status "Starting container..."
    
    docker run -d \
        --name $CONTAINER_NAME \
        --network $NETWORK_NAME \
        -p 3000:3000 \
        --env-file .env.docker \
        --restart unless-stopped \
        --health-cmd="node healthcheck.js" \
        --health-interval=30s \
        --health-timeout=10s \
        --health-retries=3 \
        -v $(pwd)/logs:/app/logs \
        -v $(pwd)/uploads:/app/uploads \
        $IMAGE_NAME:$IMAGE_TAG
    
    if [ $? -eq 0 ]; then
        print_success "Container started successfully"
    else
        print_error "Failed to start container"
        exit 1
    fi
}

# Wait for container to be healthy
wait_for_health() {
    print_status "Waiting for container to be healthy..."
    
    timeout=60
    counter=0
    
    while [ $counter -lt $timeout ]; do
        health_status=$(docker inspect --format='{{.State.Health.Status}}' $CONTAINER_NAME 2>/dev/null || echo "starting")
        
        if [ "$health_status" = "healthy" ]; then
            print_success "Container is healthy"
            return 0
        elif [ "$health_status" = "unhealthy" ]; then
            print_error "Container is unhealthy"
            docker logs $CONTAINER_NAME
            exit 1
        fi
        
        echo -n "."
        sleep 2
        counter=$((counter + 2))
    done
    
    print_warning "Health check timeout, but container is running"
}

# Show container status
show_status() {
    print_status "Container Status:"
    docker ps -f name=$CONTAINER_NAME
    
    echo
    print_status "Container Logs (last 20 lines):"
    docker logs --tail 20 $CONTAINER_NAME
    
    echo
    print_success "Deployment completed successfully!"
    echo
    echo "🌐 Backend API: http://localhost:3000"
    echo "🏥 Health Check: http://localhost:3000/health"
    echo
    echo "📋 Useful Commands:"
    echo "  View logs: docker logs -f $CONTAINER_NAME"
    echo "  Stop container: docker stop $CONTAINER_NAME"
    echo "  Restart container: docker restart $CONTAINER_NAME"
    echo "  Remove container: docker rm -f $CONTAINER_NAME"
}

# Main execution
main() {
    echo
    print_status "Starting deployment process..."
    
    check_docker
    cleanup
    build_image
    create_network
    run_container
    wait_for_health
    show_status
}

# Handle script interruption
trap 'print_error "Deployment interrupted"; exit 1' INT

# Run main function
main

echo
print_success "🎉 Cat Breeds Backend deployed successfully with Docker!"