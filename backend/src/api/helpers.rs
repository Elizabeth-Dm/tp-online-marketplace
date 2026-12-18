use std::path::Path;

use axum::extract::multipart::Field;
use axum::http::StatusCode;
use serde::de::DeserializeOwned;
use uuid::Uuid;

pub const UPLOADS_DIR: &str = "uploads/products";

pub type UploadError = (StatusCode, String);

pub fn resolve_image_ext(
    file_name: Option<&str>,
    content_type: Option<&str>,
) -> Option<&'static str> {
    if let Some(ext) = file_name
        .and_then(|name| Path::new(name).extension())
        .and_then(|e| e.to_str())
    {
        match ext.to_ascii_lowercase().as_str() {
            "png" => return Some("png"),
            "jpg" | "jpeg" => return Some("jpg"),
            "svg" => return Some("svg"),
            "webp" => return Some("webp"),
            _ => {}
        }
    }

    match content_type.map(|ct| ct.to_ascii_lowercase()).as_deref() {
        Some("image/png") => Some("png"),
        Some("image/jpeg") => Some("jpg"),
        Some("image/svg+xml") => Some("svg"),
        Some("image/webp") => Some("webp"),
        _ => None,
    }
}

pub async fn parse_json_field<T: DeserializeOwned>(field: Field<'_>) -> Result<T, UploadError> {
    let text = field.text().await.map_err(|err| {
        (
            StatusCode::BAD_REQUEST,
            format!("Invalid data field: {err}"),
        )
    })?;

    serde_json::from_str(&text).map_err(|err| {
        (
            StatusCode::BAD_REQUEST,
            format!("Invalid product JSON: {err}"),
        )
    })
}

pub async fn save_image_field(field: Field<'_>) -> Result<String, UploadError> {
    let ext = resolve_image_ext(field.file_name(), field.content_type()).ok_or_else(|| {
        (
            StatusCode::BAD_REQUEST,
            "Unsupported image format (allowed: png, jpg, svg, webp)".to_owned(),
        )
    })?;

    let bytes = field.bytes().await.map_err(|err| {
        (
            StatusCode::BAD_REQUEST,
            format!("Failed to read file: {err}"),
        )
    })?;

    tokio::fs::create_dir_all(UPLOADS_DIR)
        .await
        .map_err(|err| {
            eprintln!("Failed to create uploads dir: {err:?}");
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                "Internal server error".to_owned(),
            )
        })?;

    let filename = format!("{}.{ext}", Uuid::new_v4());
    let disk_path = Path::new(UPLOADS_DIR).join(&filename);
    tokio::fs::write(&disk_path, &bytes).await.map_err(|err| {
        eprintln!("Failed to save image {disk_path:?}: {err:?}");
        (
            StatusCode::INTERNAL_SERVER_ERROR,
            "Internal server error".to_owned(),
        )
    })?;

    Ok(format!("/uploads/products/{filename}"))
}
