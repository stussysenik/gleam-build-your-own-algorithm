class CreateByoaTables < ActiveRecord::Migration[6.0]
  def change
    create_table :users, id: false do |t|
      t.string :id, primary_key: true
      t.string :email, null: false
      t.string :password_hash, null: false
      t.timestamps
    end
    add_index :users, :email, unique: true

    create_table :cards, id: false do |t|
      t.string :id, primary_key: true
      t.string :title, null: false
      t.text :blurb, null: false
      t.string :source, null: false
      t.string :card_type, null: false
      t.string :status, null: false
      t.text :tags_text, null: false, default: ""
      t.string :palette, null: false
      t.string :accent, null: false
      t.integer :x, null: false
      t.integer :y, null: false
      t.timestamps
    end

    create_table :links do |t|
      t.string :source_id, null: false
      t.string :target_id, null: false
      t.string :shared_tag, null: false
      t.string :label, null: false
      t.integer :weight, null: false
      t.timestamps
    end

    create_table :spaces, id: false do |t|
      t.string :id, primary_key: true
      t.string :name, null: false
      t.text :description, null: false
      t.string :focus_tag, null: false
      t.string :query_label, null: false
      t.timestamps
    end

    create_table :review_items, id: false do |t|
      t.string :id, primary_key: true
      t.string :card_id, null: false
      t.string :kind, null: false
      t.text :current_value, null: false
      t.text :proposed_value, null: false
      t.integer :confidence, null: false
      t.text :critique, null: false
      t.string :state, null: false, default: "pending"
      t.timestamps
    end
  end
end
