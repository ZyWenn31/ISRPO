#!/bin/bash

IMAGE="/images/image.ppm"

if [ ! -f "$IMAGE" ]; then
    echo "PNM image not found: $IMAGE"
    exit 1
fi

aview "$IMAGE"