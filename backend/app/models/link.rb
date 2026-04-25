class Link < ApplicationRecord
  def as_json(_options = {})
    {
      id: id,
      source_id: source_id,
      target_id: target_id,
      shared_tag: shared_tag,
      label: label,
      weight: weight
    }
  end
end
