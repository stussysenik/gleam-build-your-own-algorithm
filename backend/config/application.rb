require_relative 'boot'

require "logger"
require "rails"
require "active_model/railtie"
require "active_record/railtie"
require "action_controller/railtie"

Bundler.require(*Rails.groups)

module Backend
  class Application < Rails::Application
    config.load_defaults 6.0
    config.api_only = true
    config.generators.system_tests = nil
    config.time_zone = "UTC"
  end
end
