class ReviewItem < ApplicationRecord
  self.primary_key = "id"

  enum kind: {
    title: "title",
    description: "description",
    tags: "tags"
  }

  enum state: {
    pending: "pending",
    dismissed: "dismissed",
    applied: "applied"
  }

  scope :visible, -> { where(state: "pending") }

  def as_json(_options = {})
    {
      id: id,
      card_id: card_id,
      kind: kind,
      current_value: current_value,
      proposed_value: proposed_value,
      confidence: confidence,
      critique: critique,
      state: state
    }
  end
end
