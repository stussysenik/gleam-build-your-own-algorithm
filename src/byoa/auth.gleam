import gleam/string

pub fn authenticate(
  email: String,
  password: String,
  blank_error: String,
  password_error: String,
) -> Result(String, String) {
  let clean_email = string.trim(email)
  let clean_password = string.trim(password)

  case string.length(clean_email) == 0 || string.length(clean_password) == 0 {
    True -> Error(blank_error)
    False ->
      case string.length(clean_password) < 5 {
        True -> Error(password_error)
        False -> Ok(clean_email)
      }
  }
}
