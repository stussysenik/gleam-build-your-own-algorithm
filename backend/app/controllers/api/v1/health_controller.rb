module Api
  module V1
    class HealthController < ApplicationController
      def show
        render json: { ok: true, app: "byoa-backend" }
      end
    end
  end
end
