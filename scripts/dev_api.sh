#!/usr/bin/env sh
set -eu

cd "$(dirname "$0")/../backend"

export GEM_HOME="$HOME/.gem/ruby/2.6.0"
export GEM_PATH="$HOME/.gem/ruby/2.6.0"
export BUNDLE_PATH="../.rails-bootstrap/vendor/bundle"
export BUNDLE_USER_CACHE="../.rails-bootstrap/.bundle/cache"
export BUNDLE_DISABLE_SHARED_GEMS=true

bundle install >/dev/null
bundle exec ruby -r logger bin/rails server -p "${PORT:-3000}"
