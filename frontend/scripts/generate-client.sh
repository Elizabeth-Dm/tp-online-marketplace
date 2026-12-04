#! /usr/bin/env bash

set -e

tmp_dir="./client"

bun run openapi-ts -i ../openapi.json -o $tmp_dir -c @hey-api/client-axios --no-log-file
mv $tmp_dir/types.gen.ts .
rm -r $tmp_dir
