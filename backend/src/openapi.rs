use std::fs;
use utoipa::OpenApi;
use utoipauto::utoipauto;

#[utoipauto]
#[derive(OpenApi)]
#[openapi]
struct ApiDoc;

pub fn save_openapi(path: &str) {
    if let Ok(openapi_json) = ApiDoc::openapi().to_pretty_json() {
        fs::write(path, openapi_json).ok();
    };
}
