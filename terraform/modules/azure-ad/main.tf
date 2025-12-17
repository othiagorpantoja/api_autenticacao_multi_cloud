resource "azuread_application" "this" {
  display_name = "${var.name_prefix}-app"
  web {
    redirect_uris = var.callback_urls
  }
}

resource "azuread_service_principal" "this" {
  application_id = azuread_application.this.application_id
}

resource "azuread_application_password" "this" {
  application_object_id = azuread_application.this.object_id
  display_name           = "${var.name_prefix}-secret"
}

output "app_id" {
  value = azuread_application.this.application_id
}

output "client_secret" {
  value     = azuread_application_password.this.value
  sensitive = true
}
