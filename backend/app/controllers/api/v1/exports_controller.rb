module Api
  module V1
    class ExportsController < ApplicationController
      def show
        render json: {
          cards: Card.order(:id).map(&:as_json),
          spaces: Space.order(:id).map(&:as_json),
          pending_review_count: ReviewItem.visible.count
        }
      end
    end
  end
end
