class Space < ApplicationRecord
  self.primary_key = "id"

  def as_json(_options = {})
    {
      id: id,
      name: name,
      description: description,
      focus_tag: focus_tag,
      query_label: query_label
    }
  end
end
