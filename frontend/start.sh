#!/bin/bash
set -e

cd /app

yarn install

exec yarn dev --host 0.0.0.0
