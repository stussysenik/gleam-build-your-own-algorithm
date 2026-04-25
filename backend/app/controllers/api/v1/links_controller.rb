module Api
  module V1
    class LinksController < ApplicationController
      def index
        render json: { links: Link.order(:id).map(&:as_json) }
      end
    end
  end
end
