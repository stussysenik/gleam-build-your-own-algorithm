module Api
  module V1
    class AuthController < ApplicationController
      def signup
        email = params[:email].to_s.strip.downcase
        password = params[:password].to_s.strip

        return render_error("Email and password are required.") if email.empty? || password.empty?
        return render_error("Use at least five characters.") if password.length < 5
        return render_error("Email has already been taken.") if User.exists?(email: email)

        user = User.build_with_password(id: SecureRandom.uuid, email: email, password: password)

        if user.save
          render json: { user: user.as_json }
        else
          render_error(user.errors.full_messages.join(", "))
        end
      end

      def login
        email = params[:email].to_s.strip.downcase
        password = params[:password].to_s.strip
        user = User.find_by(email: email)

        if user&.password_matches?(password)
          render json: { user: user.as_json }
        else
          render_error("Invalid email or password.", :unauthorized)
        end
      end

      private

      def render_error(message, status = :unprocessable_entity)
        render json: { error: message }, status: status
      end
    end
  end
end
