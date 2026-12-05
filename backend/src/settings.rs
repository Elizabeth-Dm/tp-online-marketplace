use config::{Config, ConfigError, Environment};
use serde::Deserialize;

#[derive(Debug, Deserialize)]
pub struct Settings {
    pub db_username: String,
    pub db_password: String,
    pub db_name: String,
    pub db_host: String,
}

impl Settings {
    pub fn new() -> Result<Self, ConfigError> {
        let builder = Config::builder().add_source(Environment::default());
        builder.build()?.try_deserialize()
    }
}
