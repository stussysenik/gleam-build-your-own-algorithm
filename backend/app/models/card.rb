class Card < ApplicationRecord
  self.primary_key = "id"

  enum status: {
    active: "active",
    archived: "archived",
    trashed: "trashed"
  }

  enum card_type: {
    article: "article",
    image: "image",
    video: "video",
    note: "note",
    book: "book",
    social: "social",
    product: "product"
  }

  validates :title, :source, :blurb, :status, :card_type, presence: true

  scope :with_status, ->(status) { status.present? ? where(status: status) : all }

  def tags
    tags_text.to_s.split(",").map(&:strip).reject(&:empty?)
  end

  def tags=(values)
    self.tags_text =
      Array(values)
      .map(&:to_s)
      .map(&:strip)
      .reject(&:empty?)
      .join(", ")
  end

  def matches_query?(query)
    haystack = [title, source, blurb, tags_text].join(" ").downcase
    haystack.include?(query.to_s.strip.downcase)
  end

  def as_json(_options = {})
    {
      id: id,
      title: title,
      blurb: blurb,
      source: source,
      card_type: card_type,
      status: status,
      tags: tags,
      palette: palette,
      accent: accent,
      x: x,
      y: y
    }
  end
end
