module Api
  module V1
    class BootstrapController < ApplicationController
      def show
        render json: {
          cards: Card.order(:id).map(&:as_json),
          links: Link.order(:id).map(&:as_json),
          spaces: Space.order(:id).map(&:as_json),
          review_items: ReviewItem.visible.order(:id).map(&:as_json)
        }
      end
    end
  end
end
