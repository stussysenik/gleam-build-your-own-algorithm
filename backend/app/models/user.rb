require "digest"

class User < ApplicationRecord
  self.primary_key = "id"

  validates :email, presence: true, uniqueness: true

  before_validation :normalize_email

  def self.build_with_password(attributes)
    password = attributes.delete(:password).to_s.strip
    new(attributes.merge(password_hash: hash_password(password)))
  end

  def password_matches?(password)
    password_hash == self.class.hash_password(password.to_s.strip)
  end

  def as_json(_options = {})
    { id: id, email: email }
  end

  def self.hash_password(password)
    Digest::SHA256.hexdigest(password)
  end

  private

  def normalize_email
    self.email = email.to_s.strip.downcase
  end
end
