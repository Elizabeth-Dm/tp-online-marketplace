use std::fs;
use utoipa::OpenApi;
use utoipauto::utoipauto;

#[utoipauto]
#[derive(OpenApi)]
#[openapi]
struct ApiDoc;

pub fn save_openapi(path: &str) {
    let openapi_json = ApiDoc::openapi().to_pretty_json().unwrap();
    fs::write(path, openapi_json).unwrap();
}
