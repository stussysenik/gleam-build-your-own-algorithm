# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `rails
# db:schema:load`. When creating a new database, `rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema.define(version: 2026_04_25_030000) do

  create_table "cards", id: :string, force: :cascade do |t|
    t.string "title", null: false
    t.text "blurb", null: false
    t.string "source", null: false
    t.string "card_type", null: false
    t.string "status", null: false
    t.text "tags_text", default: "", null: false
    t.string "palette", null: false
    t.string "accent", null: false
    t.integer "x", null: false
    t.integer "y", null: false
    t.datetime "created_at", precision: 6, null: false
    t.datetime "updated_at", precision: 6, null: false
  end

  create_table "links", force: :cascade do |t|
    t.string "source_id", null: false
    t.string "target_id", null: false
    t.string "shared_tag", null: false
    t.string "label", null: false
    t.integer "weight", null: false
    t.datetime "created_at", precision: 6, null: false
    t.datetime "updated_at", precision: 6, null: false
  end

  create_table "review_items", id: :string, force: :cascade do |t|
    t.string "card_id", null: false
    t.string "kind", null: false
    t.text "current_value", null: false
    t.text "proposed_value", null: false
    t.integer "confidence", null: false
    t.text "critique", null: false
    t.string "state", default: "pending", null: false
    t.datetime "created_at", precision: 6, null: false
    t.datetime "updated_at", precision: 6, null: false
  end

  create_table "spaces", id: :string, force: :cascade do |t|
    t.string "name", null: false
    t.text "description", null: false
    t.string "focus_tag", null: false
    t.string "query_label", null: false
    t.datetime "created_at", precision: 6, null: false
    t.datetime "updated_at", precision: 6, null: false
  end

  create_table "users", id: :string, force: :cascade do |t|
    t.string "email", null: false
    t.string "password_hash", null: false
    t.datetime "created_at", precision: 6, null: false
    t.datetime "updated_at", precision: 6, null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

end
