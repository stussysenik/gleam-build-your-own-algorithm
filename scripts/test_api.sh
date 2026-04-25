#!/usr/bin/env sh
set -eu

cd "$(dirname "$0")/../backend"

export GEM_HOME="$HOME/.gem/ruby/2.6.0"
export GEM_PATH="$HOME/.gem/ruby/2.6.0"
export BUNDLE_PATH="../.rails-bootstrap/vendor/bundle"
export BUNDLE_USER_CACHE="../.rails-bootstrap/.bundle/cache"
export BUNDLE_DISABLE_SHARED_GEMS=true

bundle install >/dev/null
bundle exec ruby -r logger bin/rails db:prepare db:seed >/dev/null
bundle exec ruby -r logger bin/rails runner 'abort("missing seeded user") unless User.find_by(email: "builder@example.com"); abort("expected 12 cards") unless Card.count == 12; abort("expected 4 spaces") unless Space.count == 4; abort("expected 3 review items") unless ReviewItem.count == 3; session = ActionDispatch::Integration::Session.new(Rails.application); session.host! "localhost"; session.get("/api/v1/bootstrap"); abort("bootstrap route failed") unless session.response&.successful?; abort("bootstrap missing cards") unless session.response.body.include?("\"cards\""); puts "api-smoke-ok"'
