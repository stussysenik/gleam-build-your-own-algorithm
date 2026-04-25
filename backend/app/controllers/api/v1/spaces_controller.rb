module Api
  module V1
    class SpacesController < ApplicationController
      def index
        render json: { spaces: Space.order(:id).map(&:as_json) }
      end

      def show
        render json: { space: Space.find(params[:id]).as_json }
      end
    end
  end
end
