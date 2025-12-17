resource "aws_cognito_user_pool" "this" {
  name = "${var.name_prefix}-user-pool"
}

resource "aws_cognito_user_pool_client" "this" {
  name            = "${var.name_prefix}-client"
  user_pool_id    = aws_cognito_user_pool.this.id
  allowed_oauth_flows_user_pool_client = true
  allowed_oauth_flows = ["code"]
  allowed_oauth_scopes = ["openid", "email", "profile"]
  callback_urls   = var.callback_urls
  logout_urls     = var.logout_urls
  supported_identity_providers = ["COGNITO"]
  generate_secret = true
}

resource "aws_cognito_user_pool_domain" "this" {
  domain       = var.domain_prefix
  user_pool_id = aws_cognito_user_pool.this.id
}

output "issuer" {
  value = aws_cognito_user_pool.this.endpoint
}

output "client_id" {
  value = aws_cognito_user_pool_client.this.id
}

output "client_secret" {
  value     = aws_cognito_user_pool_client.this.client_secret
  sensitive = true
}

output "hosted_ui_domain" {
  value = aws_cognito_user_pool_domain.this.domain
}
