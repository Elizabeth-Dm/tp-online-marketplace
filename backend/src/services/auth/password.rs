use argon2::{Argon2, PasswordHash, PasswordVerifier};

pub fn check_password_hash(password: &str, hash: &str) -> bool {
    let Ok(hash) = PasswordHash::new(hash) else {
        return false;
    };
    Argon2::default()
        .verify_password(password.as_bytes(), &hash)
        .is_ok()
}

pub fn hash_password(password: &str) -> Result<String, argon2::password_hash::Error> {
    use argon2::password_hash::PasswordHasher;

    let hash = Argon2::default().hash_password(password.as_bytes())?;
    Ok(hash.to_string())
}
