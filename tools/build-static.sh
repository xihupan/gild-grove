#!/bin/sh
set -eu

task_source_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
task_output="$task_source_root/dist"

# dist contains generated static assets only, never repository source or notes.
if [ -e "$task_output" ]; then
  rm -rf "$task_output"
fi
mkdir -p "$task_output"
for task_file in index.html 404.html privacy.html styles.css script.js robots.txt sitemap.xml; do
  cp "$task_source_root/$task_file" "$task_output/$task_file"
done
for task_directory in assets products collections; do
  cp -R "$task_source_root/$task_directory" "$task_output/$task_directory"
done
for task_optional_file in _headers _redirects; do
  if [ -f "$task_source_root/$task_optional_file" ]; then
    cp "$task_source_root/$task_optional_file" "$task_output/$task_optional_file"
  fi
done
printf '%s\n' 'Static release prepared in dist.'

# Isolated review branch only; never merge this QA commit.
cp "$task_source_root/viewport-review.html" "$task_output/viewport-review.html"
