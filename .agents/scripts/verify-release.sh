#!/usr/bin/env bash
set -u

usage() { printf 'Usage: %s THEME.zip [--version X.Y.Z] [--checksum SHA256]\n' "$0"; }
artifact="${1:-}"
expected_version=''
expected_checksum=''
if [[ -z "$artifact" ]]; then
  printf 'BLOCKED: no release artifact supplied\n' >&2
  usage >&2
  exit 2
fi
shift
while [[ "$#" -gt 0 ]]; do
  case "$1" in
    --version)
      [[ "$#" -ge 2 && -n "$2" && "$2" != --* && -z "$expected_version" ]] || { usage >&2; exit 2; }
      expected_version="$2"
      shift 2
      ;;
    --checksum)
      if [[ "$#" -lt 2 || -n "$expected_checksum" || ! "$2" =~ ^[[:xdigit:]]{64}$ ]]; then
        printf 'BLOCKED: --checksum requires one 64-digit SHA-256 value\n' >&2
        exit 2
      fi
      expected_checksum="${2,,}"
      shift 2
      ;;
    *)
      printf 'FAILED: unknown argument %q\n' "$1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

if [[ ! -f "$artifact" ]]; then printf 'BLOCKED: artifact does not exist: %q\n' "$artifact" >&2; exit 2; fi
if [[ "$artifact" != *.zip ]]; then printf 'FAILED: theme artifact must be a .zip file\n' >&2; exit 1; fi
for command_name in python3 sha256sum; do
  if ! command -v "$command_name" >/dev/null 2>&1; then
    printf 'BLOCKED: %s is unavailable\n' "$command_name" >&2
    exit 2
  fi
done

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
python3 "$script_dir/check-theme-archive.py" "$artifact" "$expected_version" "$expected_checksum" || exit 1
printf 'SUMMARY: PASSED — package structure and supplied consistency checks succeeded\n'
