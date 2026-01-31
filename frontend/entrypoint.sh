#!/bin/sh
# Copy built files to volume mount point
echo "Copying built files from /app/build to volume..."
cp -r /app/build/* /volume/ 2>/dev/null || true

# Keep container running
echo "Container running, waiting for termination..."
tail -f /dev/null