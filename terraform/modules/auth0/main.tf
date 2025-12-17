resource "auth0_client" "this" {
  name = "${var.name_prefix}-client"
  app_type = "regular_web"
  callbacks = var.callback_urls
  oidc_conformant = true
}

output "client_id" {
  value = auth0_client.this.client_id
}
output "issuer" {
  value = "https://${var.auth0_domain}/"
}

output "client_secret" {
  value     = auth0_client.this.client_secret
  sensitive = true
}
