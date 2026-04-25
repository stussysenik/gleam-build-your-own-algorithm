module Api
  module V1
    class CardsController < ApplicationController
      def index
        cards = Card.order(:id).with_status(params[:status])
        cards = cards.select { |card| card.matches_query?(params[:query]) } if params[:query].present?
        cards = cards.select { |card| card.tags.include?(params[:tag]) } if params[:tag].present?

        render json: { cards: cards.map(&:as_json) }
      end

      def create
        card = Card.new(card_params.except(:tags))
        card.tags = normalized_tags

        if card.save
          render json: { card: card.as_json }, status: :created
        else
          render json: { error: card.errors.full_messages.join(", ") }, status: :unprocessable_entity
        end
      end

      def update
        card = Card.find(params[:id])
        card.assign_attributes(card_params.except(:tags))
        card.tags = normalized_tags if params.key?(:tags)

        if card.save
          render json: { card: card.as_json }
        else
          render json: { error: card.errors.full_messages.join(", ") }, status: :unprocessable_entity
        end
      end

      private

      def normalized_tags
        values = params[:tags]
        case values
        when Array
          values
        else
          values.to_s.split(",")
        end
      end

      def card_params
        params.permit(:id, :title, :blurb, :source, :card_type, :status, :palette, :accent, :x, :y, tags: [])
      end
    end
  end
end
