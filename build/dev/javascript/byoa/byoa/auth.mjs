import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import { Ok, Error } from "../gleam.mjs";

export function authenticate(email, password, blank_error, password_error) {
  let clean_email = $string.trim(email);
  let clean_password = $string.trim(password);
  let $ = ($string.length(clean_email) === 0) || ($string.length(clean_password) === 0);
  if ($) {
    return new Error(blank_error);
  } else {
    let $1 = $string.length(clean_password) < 5;
    if ($1) {
      return new Error(password_error);
    } else {
      return new Ok(clean_email);
    }
  }
}
