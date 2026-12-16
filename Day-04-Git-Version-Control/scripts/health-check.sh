#!/bin/bash

echo "================================"
echo "       SYSTEM HEALTH CHECK"
echo "================================"

echo "Hostname: $(hostname)"
echo "Current Date: $(date)"

echo ""
echo "Disk Usage:"
df -h /

echo ""
echo "Memory Information:"
free -h

echo ""
echo "Health check completed successfully!"