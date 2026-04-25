Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      get "bootstrap", to: "bootstrap#show"
      get "health", to: "health#show"
      post "auth/login", to: "auth#login"
      post "auth/signup", to: "auth#signup"

      resources :cards, only: [:index, :create, :update]
      resources :links, only: [:index]
      resources :spaces, only: [:index, :show]
      resources :review_items, only: [:index, :update] do
        post :apply, on: :member
        post :dismiss, on: :member
      end
      get "export", to: "exports#show"
    end
  end
end
