module Api
  module V1
    class ReviewItemsController < ApplicationController
      def index
        render json: { review_items: ReviewItem.visible.order(:id).map(&:as_json) }
      end

      def update
        item = ReviewItem.find(params[:id])
        item.update!(review_item_params)
        render json: { review_item: item.as_json }
      end

      def apply
        item = ReviewItem.find(params[:id])
        item.assign_attributes(review_item_params)
        item.save! if item.changed?
        card = Card.find(item.card_id)

        case item.kind
        when "title"
          card.update!(title: item.proposed_value)
        when "description"
          card.update!(blurb: item.proposed_value)
        when "tags"
          card.tags = item.proposed_value.split(",")
          card.save!
        end

        item.update!(state: "applied")
        render json: { review_item: item.as_json, card: card.as_json }
      end

      def dismiss
        item = ReviewItem.find(params[:id])
        item.update!(state: "dismissed")
        render json: { review_item: item.as_json }
      end

      private

      def review_item_params
        params.permit(:proposed_value, :confidence, :critique)
      end
    end
  end
end
